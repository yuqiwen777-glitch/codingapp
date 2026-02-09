import { useState } from 'react';
import Editor from '@monaco-editor/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Play, RotateCcw, Lightbulb, CheckCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import type { Exercise } from '@/data/exercises';

interface CodeEditorProps {
  exercise: Exercise;
  language: string;
  onBack: () => void;
}

export function CodeEditor({ exercise, language, onBack }: CodeEditorProps) {
  const [code, setCode] = useState(exercise.starterCode);
  const [output, setOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [currentHintIndex, setCurrentHintIndex] = useState(0);

  const handleRun = () => {
    setIsRunning(true);
    setOutput('');
    
    // 模拟代码执行
    setTimeout(() => {
      setIsRunning(false);
      
      // 简单的模拟输出
      if (code.includes('print') || code.includes('printf') || code.includes('cout') || code.includes('System.out')) {
        if (code === exercise.solution || code.trim() === exercise.solution.trim()) {
          setOutput('✅ 运行成功！\n\n输出结果:\n' + getExpectedOutput());
        } else {
          setOutput('📝 代码已运行\n\n注意：你的代码可能与预期答案不同，请继续尝试！\n\n提示：点击查看提示获取帮助');
        }
      } else {
        setOutput('⚠️ 请添加输出语句来查看结果');
      }
    }, 1000);
  };

  const getExpectedOutput = () => {
    if (exercise.testCases && exercise.testCases.length > 0) {
      return exercise.testCases[0].output;
    }
    return 'Hello, World!';
  };

  const handleReset = () => {
    setCode(exercise.starterCode);
    setOutput('');
    setShowSolution(false);
  };

  const getLanguageMode = (lang: string) => {
    const modeMap: Record<string, string> = {
      'python': 'python',
      'c': 'c',
      'cpp': 'cpp',
      'java': 'java',
      'sql': 'sql'
    };
    return modeMap[lang] || 'plaintext';
  };

  const difficultyLabels = {
    easy: { text: '简单', color: 'bg-green-100 text-green-700' },
    medium: { text: '中等', color: 'bg-yellow-100 text-yellow-700' },
    hard: { text: '困难', color: 'bg-red-100 text-red-700' }
  };

  return (
    <div className="container mx-auto px-4 py-6 h-[calc(100vh-80px)]">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-full">
        {/* 左侧：题目描述 */}
        <div className="flex flex-col gap-4 overflow-auto">
          <div className="flex items-center justify-between">
            <Button variant="outline" size="sm" onClick={onBack}>
              ← 返回题目列表
            </Button>
            <Badge variant="secondary" className={difficultyLabels[exercise.difficulty].color}>
              {difficultyLabels[exercise.difficulty].text}
            </Badge>
          </div>

          <Card>
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold mb-4">{exercise.title}</h2>
              <p className="text-gray-700 mb-6">{exercise.description}</p>
              
              {exercise.testCases && exercise.testCases.length > 0 && (
                <div className="mb-6">
                  <h3 className="font-semibold mb-2 text-gray-900">示例：</h3>
                  <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                    {exercise.testCases.map((testCase, idx) => (
                      <div key={idx}>
                        <div className="text-sm">
                          <span className="text-gray-500">输入：</span>
                          <code className="bg-gray-200 px-2 py-0.5 rounded">{testCase.input || '无'}</code>
                        </div>
                        <div className="text-sm">
                          <span className="text-gray-500">输出：</span>
                          <code className="bg-gray-200 px-2 py-0.5 rounded">{testCase.output}</code>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setShowHint(!showHint)}
                >
                  <Lightbulb className="w-4 h-4 mr-1" />
                  提示
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setShowSolution(!showSolution)}
                >
                  <CheckCircle className="w-4 h-4 mr-1" />
                  {showSolution ? '隐藏答案' : '查看答案'}
                </Button>
              </div>

              {showHint && (
                <div className="mt-4 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <p className="text-sm text-yellow-800">
                    💡 提示 {currentHintIndex + 1}/{exercise.hints.length}：
                    {exercise.hints[currentHintIndex]}
                  </p>
                  {exercise.hints.length > 1 && currentHintIndex < exercise.hints.length - 1 && (
                    <Button 
                      variant="link" 
                      size="sm" 
                      className="mt-2 p-0"
                      onClick={() => setCurrentHintIndex(currentHintIndex + 1)}
                    >
                      下一个提示 →
                    </Button>
                  )}
                </div>
              )}

              {showSolution && (
                <div className="mt-4 bg-green-50 border border-green-200 rounded-lg p-4">
                  <p className="text-sm font-medium text-green-800 mb-2">参考答案：</p>
                  <pre className="text-sm bg-green-100 p-3 rounded overflow-auto">
                    <code>{exercise.solution}</code>
                  </pre>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* 右侧：代码编辑器 */}
        <div className="flex flex-col gap-4">
          <Card className="flex-1 flex flex-col overflow-hidden">
            <div className="bg-gray-900 text-white px-4 py-2 flex items-center justify-between">
              <span className="text-sm font-medium">代码编辑器</span>
              <div className="flex gap-2">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={handleReset}
                  className="text-gray-400 hover:text-white"
                >
                  <RotateCcw className="w-4 h-4" />
                </Button>
              </div>
            </div>
            <div className="flex-1">
              <Editor
                height="100%"
                language={getLanguageMode(language)}
                value={code}
                onChange={(value) => setCode(value || '')}
                theme="vs-dark"
                options={{
                  minimap: { enabled: false },
                  fontSize: 14,
                  lineNumbers: 'on',
                  roundedSelection: false,
                  scrollBeyondLastLine: false,
                  automaticLayout: true,
                  tabSize: 4,
                  insertSpaces: true,
                }}
              />
            </div>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="font-medium text-gray-700">运行结果</span>
                <Button 
                  onClick={handleRun} 
                  disabled={isRunning}
                  className="bg-green-500 hover:bg-green-600 text-white"
                >
                  <Play className="w-4 h-4 mr-1" />
                  {isRunning ? '运行中...' : '运行代码'}
                </Button>
              </div>
              <div className="bg-gray-900 text-green-400 font-mono text-sm p-4 rounded-lg min-h-[100px] whitespace-pre-wrap">
                {output || '> 点击"运行代码"查看结果...'}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
