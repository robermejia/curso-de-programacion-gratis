import { useEffect, useRef, useState } from 'react';
import { codeToHtml } from 'shiki';

export default function CodeBlock({ code, language = 'java' }) {
  const [html, setHtml] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const codeRef = useRef(null);

  useEffect(() => {
    let isMounted = true;

    async function highlightCode() {
      try {
        setIsLoading(true);
        const highlighted = await codeToHtml(code, {
          lang: language,
          theme: 'github-dark',
        });
        
        if (isMounted) {
          setHtml(highlighted);
          setIsLoading(false);
        }
      } catch (error) {
        console.error('Error highlighting code:', error);
        if (isMounted) {
          setHtml(`<pre><code>${escapeHtml(code)}</code></pre>`);
          setIsLoading(false);
        }
      }
    }

    highlightCode();

    return () => {
      isMounted = false;
    };
  }, [code, language]);

  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  if (isLoading) {
    return (
      <div className="code-block-loading">
        <div className="code-block-skeleton"></div>
      </div>
    );
  }

  return (
    <div className="code-block-container">
      <div className="code-block-header">
        <span className="code-block-language">{language}</span>
        <button
          className="code-block-copy"
          onClick={(e) => {
            navigator.clipboard.writeText(code);
            const button = e.target;
            const originalText = button.textContent;
            button.textContent = '✓ Copiado';
            setTimeout(() => {
              button.textContent = originalText;
            }, 2000);
          }}
        >
          Copiar
        </button>
      </div>
      <div
        ref={codeRef}
        className="code-block-content"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
}

