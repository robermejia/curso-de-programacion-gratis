import { useState, useEffect } from 'react';
import CodeBlock from './CodeBlock';

export default function LessonView({ lesson, courseColor, onNext, onPrevious, hasNext, hasPrevious }) {
  // Función para procesar el contenido y extraer bloques de código
  const processContent = (content) => {
    const lines = content.split('\n');
    const elements = [];
    let currentCodeBlock = null;
    let currentCodeLanguage = 'java';
    let currentText = [];
    let keyCounter = 0;

    const flushText = () => {
      if (currentText.length > 0) {
        const textContent = currentText.join('\n');
        // Procesar el texto como markdown básico
        textContent.split('\n').forEach((line) => {
          if (line.startsWith('# ')) {
            elements.push(<h1 key={keyCounter++}>{line.substring(2)}</h1>);
          } else if (line.startsWith('## ')) {
            elements.push(<h2 key={keyCounter++}>{line.substring(3)}</h2>);
          } else if (line.startsWith('### ')) {
            elements.push(<h3 key={keyCounter++}>{line.substring(4)}</h3>);
          } else if (line.startsWith('- ')) {
            elements.push(<li key={keyCounter++} style={{ marginLeft: '20px' }}>{line.substring(2)}</li>);
          } else if (line.trim() === '') {
            elements.push(<br key={keyCounter++} />);
          } else if (line.includes('**')) {
            const parts = line.split('**');
            elements.push(
              <p key={keyCounter++}>
                {parts.map((part, i) => 
                  i % 2 === 1 ? <strong key={i}>{part}</strong> : part
                )}
              </p>
            );
          } else if (line.trim() !== '') {
            // Procesar código inline con backticks
            const processedLine = line.split(/(`[^`]+`)/g).map((part, i) => {
              if (part.startsWith('`') && part.endsWith('`')) {
                return <code key={i} style={{ 
                  background: 'var(--bg-tertiary)', 
                  padding: '0.2rem 0.5rem', 
                  borderRadius: '4px',
                  fontFamily: 'monospace',
                  color: courseColor
                }}>{part.slice(1, -1)}</code>;
              }
              return part;
            });
            elements.push(<p key={keyCounter++}>{processedLine}</p>);
          }
        });
        currentText = [];
      }
    };

    lines.forEach((line) => {
      const trimmedLine = line.trim();
      
      // Detectar inicio de bloque de código (```java, ```, etc.)
      if (trimmedLine.startsWith('```')) {
        // Si hay texto acumulado, procesarlo primero
        flushText();
        
        // Extraer el lenguaje si existe (```java, ```javascript, etc.)
        const match = trimmedLine.match(/^```(\w+)?/);
        if (match) {
          currentCodeLanguage = (match[1] && match[1].trim()) || 'java';
          currentCodeBlock = [];
        }
      }
      // Detectar fin de bloque de código
      else if (trimmedLine === '```' && currentCodeBlock !== null) {
        const codeContent = currentCodeBlock.join('\n').trim();
        if (codeContent) {
          elements.push(
            <div key={keyCounter++} style={{ margin: '1.5rem 0' }}>
              <CodeBlock code={codeContent} language={currentCodeLanguage} />
            </div>
          );
        }
        currentCodeBlock = null;
        currentCodeLanguage = 'java';
      }
      // Acumular líneas de código
      else if (currentCodeBlock !== null) {
        currentCodeBlock.push(line);
      }
      // Acumular texto normal
      else {
        currentText.push(line);
      }
    });

    // Procesar cualquier texto restante
    flushText();

    return elements;
  };

  return (
    <div className="lesson-view">
      <div className="lesson-header">
        <h1 className="lesson-title">{lesson.title}</h1>
        <div className="lesson-navigation">
          <button
            className="nav-button"
            onClick={onPrevious}
            disabled={!hasPrevious}
            style={{ '--course-color': courseColor }}
          >
            ← Anterior
          </button>
          <button
            className="nav-button"
            onClick={onNext}
            disabled={!hasNext}
            style={{ '--course-color': courseColor }}
          >
            Siguiente →
          </button>
        </div>
      </div>

      <div className="lesson-content">
        <div className="lesson-text">
          {processContent(lesson.content)}
        </div>

        {lesson.code && (
          <div className="lesson-code">
            <CodeBlock code={lesson.code.trim()} language="java" />
          </div>
        )}

        {lesson.explanation && (
          <div className="lesson-explanation">
            <h3>💡 Explicación</h3>
            <div className="explanation-text">
              {lesson.explanation.split('\n').map((line, index) => {
                if (line.trim() === '') {
                  return <br key={index} />;
                }
                if (line.includes('**')) {
                  const parts = line.split('**');
                  return (
                    <p key={index}>
                      {parts.map((part, i) => 
                        i % 2 === 1 ? <strong key={i}>{part}</strong> : part
                      )}
                    </p>
                  );
                }
                if (line.startsWith('- ')) {
                  return <li key={index} style={{ marginLeft: '20px', marginTop: '8px' }}>{line.substring(2)}</li>;
                }
                return <p key={index}>{line}</p>;
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

