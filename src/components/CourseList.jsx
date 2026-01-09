// Función para obtener el icono de Devicon
const getCourseLogo = (courseId) => {
  // Mapeo de IDs de curso a nombres de Devicon
  // Repositorio: https://github.com/devicons/devicon
  const deviconMap = {
    'java': 'java',
    'python': 'python',
    'javascript': 'javascript',
    'react': 'react',
    'angular': 'angularjs',
    'postgresql': 'postgresql',
    'tailwind': 'tailwindcss',
    'spring-boot': 'spring',
  };
  
  const iconName = deviconMap[courseId];
  if (!iconName) return null;
  
  // URL de Devicon usando jsDelivr CDN
  // Estructura: https://cdn.jsdelivr.net/gh/devicons/devicon/icons/[nombre]/[nombre]-original.svg
  const deviconUrl = `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${iconName}/${iconName}-original.svg`;
  
  return (
    <img 
      src={deviconUrl}
      alt={`${iconName} icon`}
      loading="lazy"
      onError={(e) => {
        // Si falla con -original, intentar con -plain
        const plainUrl = `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${iconName}/${iconName}-plain.svg`;
        if (e.target.src !== plainUrl) {
          e.target.src = plainUrl;
          return;
        }
        
        // Si falla, intentar con raw.githubusercontent.com
        const fallbackUrl = `https://raw.githubusercontent.com/devicons/devicon/master/icons/${iconName}/${iconName}-original.svg`;
        if (e.target.src !== fallbackUrl) {
          e.target.src = fallbackUrl;
          return;
        }
        
        // Si todo falla, mostrar fallback con la primera letra
        e.target.style.display = 'none';
        const parent = e.target.parentElement;
        if (parent) {
          parent.innerHTML = '';
          const fallbackText = document.createTextNode(iconName.charAt(0).toUpperCase());
          parent.appendChild(fallbackText);
          parent.style.fontSize = '1.5rem';
          parent.style.fontWeight = '700';
          parent.style.display = 'flex';
          parent.style.alignItems = 'center';
          parent.style.justifyContent = 'center';
        }
      }}
    />
  );
};

export default function CourseList({ courses, onSelectCourse }) {
  return (
    <div className="course-list">
      <div className="course-list-header">
        <h1>Plataforma de Cursos</h1>
        <p>Selecciona un curso para comenzar</p>
      </div>
      
      <div className="courses-grid">
        {courses.map((course) => (
          <div
            key={course.id}
            className="course-card"
            onClick={() => onSelectCourse(course)}
            style={{
              '--course-color': course.color,
              '--course-secondary': course.secondaryColor,
            }}
          >
            <div className="course-card-header">
              <div 
                className="course-icon" 
                style={{ 
                  backgroundColor: ['java', 'react', 'spring-boot', 'tailwind', 'angular', 'python'].includes(course.id) ? '#ffffff' : course.color 
                }}
              >
                {getCourseLogo(course.id) || (
                  <span style={{ fontSize: '1.5rem', fontWeight: '700' }}>
                    {course.name.charAt(0)}
                  </span>
                )}
              </div>
              <div className="course-info">
                <h2>{course.name}</h2>
                <span className="course-version">{course.version}</span>
              </div>
            </div>
            <p className="course-description">{course.description}</p>
            <div className="course-stats">
              {course.lessons.length > 0 ? (
                <span>{course.lessons.length} lecciones</span>
              ) : (
                <span className="coming-soon">Próximamente</span>
              )}
            </div>
          </div>
        ))}
      </div>
      
      <footer className="course-list-footer">
        <p className="footer-text">
          Desarrollado por <span className="footer-author">Roberto Mejía Collazos</span> © 2026
        </p>
      </footer>
    </div>
  );
}

