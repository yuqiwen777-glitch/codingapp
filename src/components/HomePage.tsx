import { languages } from '@/data/exercises';
import { LanguageCard } from './LanguageCard';
import { Trophy, Target, Zap, Star } from 'lucide-react';

interface HomePageProps {
  onSelectLanguage: (languageId: string) => void;
}

export function HomePage({ onSelectLanguage }: HomePageProps) {
  const totalExercises = languages.reduce((sum, lang) => sum + lang.exercises.length, 0);
  const totalLanguages = languages.length;

  return (
    <div className="min-h-screen bg-gradient-to-b from-violet-50 to-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 px-4">
        <div className="absolute inset-0 bg-gradient-to-br from-violet-100/50 via-purple-50/50 to-pink-100/50" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-violet-200/30 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-200/30 rounded-full blur-3xl" />
        
        <div className="container mx-auto relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm mb-6">
              <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
              <span className="text-sm font-medium text-gray-700">轻松学习编程，从零开始</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-violet-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              编程训练营
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              通过有趣的练习题，轻松掌握 C、C++、Java、Python、SQL 等编程语言。
              <br />
              无论你是初学者还是想巩固基础，这里都有适合你的内容！
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl shadow-sm">
                <div className="w-10 h-10 bg-violet-100 rounded-lg flex items-center justify-center">
                  <Target className="w-5 h-5 text-violet-600" />
                </div>
                <div className="text-left">
                  <p className="text-2xl font-bold text-gray-900">{totalExercises}</p>
                  <p className="text-sm text-gray-500">精选题目</p>
                </div>
              </div>
              
              <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl shadow-sm">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Zap className="w-5 h-5 text-purple-600" />
                </div>
                <div className="text-left">
                  <p className="text-2xl font-bold text-gray-900">{totalLanguages}</p>
                  <p className="text-sm text-gray-500">编程语言</p>
                </div>
              </div>
              
              <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl shadow-sm">
                <div className="w-10 h-10 bg-pink-100 rounded-lg flex items-center justify-center">
                  <Trophy className="w-5 h-5 text-pink-600" />
                </div>
                <div className="text-left">
                  <p className="text-2xl font-bold text-gray-900">免费</p>
                  <p className="text-sm text-gray-500">永久学习</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Languages Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">选择你想学习的语言</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              我们提供多种流行编程语言的练习题，从入门到进阶，循序渐进提升你的编程能力
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {languages.map((language) => (
              <LanguageCard 
                key={language.id} 
                language={language} 
                onSelect={onSelectLanguage}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">练习方式</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-violet-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-violet-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">即时反馈</h3>
              <p className="text-gray-600">Python 与 SQL 在浏览器执行，C、C++ 和 Java 导出到本机编译</p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Target className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">循序渐进</h3>
              <p className="text-gray-600">从简单到困难，题目难度分级，适合不同水平的学习者</p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-pink-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-pink-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">完全免费</h3>
              <p className="text-gray-600">18 道练习全部开放，草稿保存在本机</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="bg-gradient-to-r from-violet-600 to-purple-600 rounded-3xl p-12 text-center text-white">
            <h2 className="text-3xl font-bold mb-4">准备好开始你的编程之旅了吗？</h2>
            <p className="text-violet-100 mb-8 max-w-2xl mx-auto">
              选择一门语言，从第一题开始，每天进步一点点，成为优秀的程序员！
            </p>
            <button 
              onClick={() => document.getElementById('languages')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-white text-violet-600 px-8 py-3 rounded-xl font-semibold hover:bg-violet-50 transition-colors"
            >
              立即开始学习
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t">
        <div className="container mx-auto text-center text-gray-500">
          <p>© 编程训练营 - 让编程学习变得简单有趣</p>
        </div>
      </footer>
    </div>
  );
}

