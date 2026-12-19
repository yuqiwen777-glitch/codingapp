import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Code } from "lucide-react";
import type { Language } from "@/data/exercises";

interface LanguageCardProps {
  language: Language;
  onSelect: (languageId: string) => void;
}

export function LanguageCard({ language, onSelect }: LanguageCardProps) {
  const completedCount = language.exercises.filter((e) =>
    localStorage.getItem("lab:" + e.id + ":pass"),
  ).length;
  const progress = (completedCount / language.exercises.length) * 100;

  return (
    <Card className="group hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-violet-200 overflow-hidden">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div
            className={`w-16 h-16 rounded-2xl ${language.bgColor} flex items-center justify-center text-3xl`}
          >
            {language.icon}
          </div>
          <div className="flex items-center gap-1 text-sm text-gray-500">
            <Code className="w-4 h-4" />
            <span>{language.exercises.length} 题</span>
          </div>
        </div>

        <h3 className={`text-xl font-bold mb-2 ${language.color}`}>
          {language.name}
        </h3>

        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {language.description}
        </p>

        {["python", "sql"].includes(language.id) ? (
          <div className="mb-4">
            <div className="flex justify-between text-sm mb-1">
              <span className="text-gray-500">进度</span>
              <span className="font-medium text-violet-600">
                {completedCount}/{language.exercises.length}
              </span>
            </div>
            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-violet-500 to-purple-500 transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        ) : (
          <p className="mb-4 text-sm">本地编译练习</p>
        )}

        <Button
          onClick={() => onSelect(language.id)}
          className="w-full bg-gradient-to-r from-violet-500 to-purple-600 hover:from-violet-600 hover:to-purple-700 text-white"
        >
          开始学习
          <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
        </Button>
      </CardContent>
    </Card>
  );
}
