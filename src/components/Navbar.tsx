import { Code2, Trophy, BookOpen, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface NavbarProps {
  currentView: 'home' | 'language' | 'exercise';
  onNavigate: (view: 'home') => void;
}

export function Navbar({ currentView, onNavigate }: NavbarProps) {
  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div 
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => onNavigate('home')}
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center">
            <Code2 className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
            编程训练营
          </span>
        </div>

        <div className="flex items-center gap-2">
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => onNavigate('home')}
            className={currentView === 'home' ? 'bg-violet-100 text-violet-700' : ''}
          >
            <Home className="w-4 h-4 mr-2" />
            首页
          </Button>
          <Button variant="ghost" size="sm">
            <BookOpen className="w-4 h-4 mr-2" />
            教程
          </Button>
          <Button variant="ghost" size="sm">
            <Trophy className="w-4 h-4 mr-2" />
            成就
          </Button>
        </div>
      </div>
    </nav>
  );
}
