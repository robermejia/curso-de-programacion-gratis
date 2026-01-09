import { useState } from 'react';
import './App.css';
import CourseList from './components/CourseList';
import Layout from './components/Layout';
import LessonView from './components/LessonView';
import { javaCourse } from './data/javaCourse';
import { pythonCourse } from './data/pythonCourse';
import { javascriptCourse } from './data/javascriptCourse';
import { reactCourse } from './data/reactCourse';
import { angularCourse } from './data/angularCourse';
import { postgresqlCourse } from './data/postgresqlCourse';
import { tailwindCourse } from './data/tailwindCourse';
import { springBootCourse } from './data/springBootCourse';

function App() {
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [currentLessonIndex, setCurrentLessonIndex] = useState(0);

  // Ordenar cursos: Backend primero, luego Frontend, luego Bases de datos, luego Frameworks
  const courses = [
    javaCourse,
    pythonCourse,
    javascriptCourse,
    reactCourse,
    angularCourse,
    springBootCourse,
    postgresqlCourse,
    tailwindCourse,
  ];

  const handleSelectCourse = (course) => {
    setSelectedCourse(course);
    setCurrentLessonIndex(0);
  };

  const handleBack = () => {
    setSelectedCourse(null);
    setCurrentLessonIndex(0);
  };

  const handleLessonSelect = (lesson) => {
    const index = selectedCourse.lessons.findIndex(l => l.id === lesson.id);
    if (index !== -1) {
      setCurrentLessonIndex(index);
    }
  };

  const handleNext = () => {
    if (currentLessonIndex < selectedCourse.lessons.length - 1) {
      setCurrentLessonIndex(currentLessonIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentLessonIndex > 0) {
      setCurrentLessonIndex(currentLessonIndex - 1);
    }
  };

  const currentLesson = selectedCourse ? selectedCourse.lessons[currentLessonIndex] : null;

  return (
    <div className="app">
      {!selectedCourse ? (
        <CourseList courses={courses} onSelectCourse={handleSelectCourse} />
      ) : selectedCourse.lessons.length === 0 ? (
        <div className="coming-soon-page">
          <div className="coming-soon-content">
            <h1>Curso de {selectedCourse.name}</h1>
            <p>Este curso estará disponible próximamente.</p>
            <button 
              className="back-button" 
              onClick={handleBack}
              style={{ '--course-color': selectedCourse.color }}
            >
              ← Volver a cursos
            </button>
          </div>
        </div>
      ) : (
        <Layout
          course={selectedCourse}
          onBack={handleBack}
          currentLesson={currentLesson}
          lessons={selectedCourse.lessons}
          onLessonSelect={handleLessonSelect}
        >
          <LessonView
            lesson={currentLesson}
            courseColor={selectedCourse.color}
            onNext={handleNext}
            onPrevious={handlePrevious}
            hasNext={currentLessonIndex < selectedCourse.lessons.length - 1}
            hasPrevious={currentLessonIndex > 0}
          />
        </Layout>
      )}
    </div>
  );
}

export default App;
