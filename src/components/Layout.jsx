import { useState } from 'react';

export default function Layout({ children, course, onBack, currentLesson, lessons, onLessonSelect }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  if (!course) {
    return <>{children}</>;
  }

  const isWhiteColor = course.color === '#FFFFFF' || course.color === '#ffffff' || course.color.toLowerCase() === '#ffffff';

  return (
    <div className="layout">
      <header className="app-header" style={{ '--course-color': course.color }}>
        <div className="header-content">
          <button className="sidebar-toggle" onClick={() => setSidebarOpen(!sidebarOpen)}>
            ☰
          </button>
          <div className="header-title">
            <h1>{course.name} {course.version}</h1>
            {currentLesson && <span className="current-lesson">{currentLesson.title}</span>}
          </div>
          <button className={`back-button ${isWhiteColor ? 'white-course' : ''}`} onClick={onBack}>
            ← Volver a cursos
          </button>
        </div>
      </header>

      <div className="layout-body">
        <aside className={`sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
          <div className="sidebar-header">
            <h3>Lecciones</h3>
          </div>
          <nav className="lesson-nav">
            {lessons.map((lesson, index) => {
              const isActive = currentLesson?.id === lesson.id;
              const isWhiteColor = course.color === '#FFFFFF' || course.color === '#ffffff' || course.color.toLowerCase() === '#ffffff';
              return (
                <button
                  key={lesson.id}
                  className={`lesson-nav-item ${isActive ? 'active' : ''}`}
                  onClick={() => onLessonSelect(lesson)}
                  style={{ '--course-color': course.color }}
                >
                  <span className={`lesson-number ${isActive && isWhiteColor ? 'white-bg' : ''}`}>
                    {index + 1}
                  </span>
                  <span className="lesson-name">{lesson.title}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        <main className="main-content">
          {children}
        </main>
      </div>
    </div>
  );
}

