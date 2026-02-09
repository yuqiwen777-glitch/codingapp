import { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { HomePage } from '@/components/HomePage';
import { ExerciseList } from '@/components/ExerciseList';
import { CodeEditor } from '@/components/CodeEditor';
import { getLanguageById, type Exercise } from '@/data/exercises';
import './App.css';

type ViewState = 
  | { type: 'home' }
  | { type: 'language'; languageId: string }
  | { type: 'exercise'; languageId: string; exercise: Exercise };

function App() {
  const [view, setView] = useState<ViewState>({ type: 'home' });

  const handleNavigateHome = () => {
    setView({ type: 'home' });
  };

  const handleSelectLanguage = (languageId: string) => {
    setView({ type: 'language', languageId });
  };

  const handleSelectExercise = (exercise: Exercise) => {
    if (view.type === 'language') {
      setView({ type: 'exercise', languageId: view.languageId, exercise });
    }
  };

  const handleBackToLanguage = () => {
    if (view.type === 'exercise') {
      setView({ type: 'language', languageId: view.languageId });
    }
  };

  const renderContent = () => {
    switch (view.type) {
      case 'home':
        return <HomePage onSelectLanguage={handleSelectLanguage} />;
      
      case 'language': {
        const language = getLanguageById(view.languageId);
        if (!language) return <HomePage onSelectLanguage={handleSelectLanguage} />;
        return (
          <ExerciseList 
            language={language} 
            onBack={handleNavigateHome}
            onSelectExercise={handleSelectExercise}
          />
        );
      }
      
      case 'exercise':
        return (
          <CodeEditor 
            exercise={view.exercise}
            language={view.languageId}
            onBack={handleBackToLanguage}
          />
        );
      
      default:
        return <HomePage onSelectLanguage={handleSelectLanguage} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar 
        currentView={view.type} 
        onNavigate={handleNavigateHome}
      />
      {renderContent()}
    </div>
  );
}

export default App;
