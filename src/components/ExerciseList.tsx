import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Play, CheckCircle, Circle, Lock } from 'lucide-react';
import type { Language, Exercise } from '@/data/exercises';

interface ExerciseListProps {
  language: Language;
  onBack: () => void;
  onSelectExercise: (exercise: Exercise) => void;
}

const difficultyLabels = {
  easy: { text: '简单', color: 'bg-green-100 text-green-700' },
  medium: { text: '中等', color: 'bg-yellow-100 text-yellow-700' },
  hard: { text: '困难', color: 'bg-red-100 text-red-700' }
};

export function ExerciseList({ language, onBack, onSelectExercise }: ExerciseListProps) {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center gap-4 mb-8">
        <Button variant="outline" size="icon" onClick={onBack}>
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <div>
          <div className="flex items-center gap-3">
            <span className="text-3xl">{language.icon}</span>
            <h1 className={`text-3xl font-bold ${language.color}`}>{language.name}</h1>
          </div>
          <p className="text-gray-600 mt-1">{language.description}</p>
        </div>
      </div>

      <div className="grid gap-4">
        {language.exercises.map((exercise) => {
          const isLocked = false;
          const isCompleted = Boolean(localStorage.getItem('lab:'+exercise.id+':pass'));
          const difficulty = difficultyLabels[exercise.difficulty];

          return (
            <Card 
              key={exercise.id}
              className={`group transition-all duration-300 ${
                isLocked 
                  ? 'opacity-60 cursor-not-allowed' 
                  : 'hover:shadow-lg cursor-pointer border-2 border-transparent hover:border-violet-200'
              }`}
              onClick={() => !isLocked && onSelectExercise(exercise)}
            >
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      isCompleted 
                        ? 'bg-green-100' 
                        : isLocked 
                          ? 'bg-gray-100' 
                          : 'bg-violet-100'
                    }`}>
                      {isCompleted ? (
                        <CheckCircle className="w-6 h-6 text-green-600" />
                      ) : isLocked ? (
                        <Lock className="w-5 h-5 text-gray-400" />
                      ) : (
                        <Circle className="w-6 h-6 text-violet-600" />
                      )}
                    </div>
                    
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-lg">{exercise.title}</h3>
                        <Badge variant="secondary" className={difficulty.color}>
                          {difficulty.text}
                        </Badge>
                      </div>
                      <p className="text-gray-600 text-sm">{exercise.description}</p>
                    </div>
                  </div>

                  {!isLocked && (
                    <Button 
                      size="sm" 
                      className="bg-violet-500 hover:bg-violet-600 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Play className="w-4 h-4 mr-1" />
                      开始
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}


