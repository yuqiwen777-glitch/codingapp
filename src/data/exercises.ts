export interface Exercise {
  id: string;
  title: string;
  description: string;
  difficulty: 'easy' | 'medium' | 'hard';
  starterCode: string;
  solution: string;
  hints: string[];
  testCases?: {
    input: string;
    output: string;
  }[];
}

export interface Language {
  id: string;
  name: string;
  icon: string;
  color: string;
  bgColor: string;
  description: string;
  exercises: Exercise[];
}

export const languages: Language[] = [
  {
    id: 'python',
    name: 'Python',
    icon: '🐍',
    color: 'text-yellow-600',
    bgColor: 'bg-yellow-100',
    description: '简洁优雅的编程语言，适合初学者入门',
    exercises: [
      {
        id: 'py-1',
        title: 'Hello World',
        description: '编写一个程序，输出 "Hello, World!"',
        difficulty: 'easy',
        starterCode: '# 在这里写下你的代码\n',
        solution: 'print("Hello, World!")',
        hints: ['使用 print() 函数来输出内容'],
        testCases: [{ input: '', output: 'Hello, World!' }]
      },
      {
        id: 'py-2',
        title: '两数之和',
        description: '编写一个函数，接收两个数字并返回它们的和',
        difficulty: 'easy',
        starterCode: 'def add_numbers(a, b):\n    # 在这里写下你的代码\n    pass\n\n# 测试\nprint(add_numbers(3, 5))',
        solution: 'def add_numbers(a, b):\n    return a + b\n\nprint(add_numbers(3, 5))',
        hints: ['使用 return 语句返回结果', '直接使用 + 运算符相加'],
        testCases: [
          { input: '3, 5', output: '8' },
          { input: '10, 20', output: '30' }
        ]
      },
      {
        id: 'py-3',
        title: '判断奇偶数',
        description: '编写一个函数，判断一个数字是奇数还是偶数',
        difficulty: 'easy',
        starterCode: 'def check_odd_even(n):\n    # 在这里写下你的代码\n    pass\n\n# 测试\nprint(check_odd_even(4))\nprint(check_odd_even(7))',
        solution: 'def check_odd_even(n):\n    if n % 2 == 0:\n        return "偶数"\n    else:\n        return "奇数"\n\nprint(check_odd_even(4))\nprint(check_odd_even(7))',
        hints: ['使用 % 运算符取余数', '如果 n % 2 == 0 则是偶数'],
        testCases: [
          { input: '4', output: '偶数' },
          { input: '7', output: '奇数' }
        ]
      },
      {
        id: 'py-4',
        title: '计算阶乘',
        description: '编写一个函数，计算一个数字的阶乘（n!）',
        difficulty: 'medium',
        starterCode: 'def factorial(n):\n    # 在这里写下你的代码\n    pass\n\n# 测试\nprint(factorial(5))',
        solution: 'def factorial(n):\n    if n <= 1:\n        return 1\n    result = 1\n    for i in range(2, n + 1):\n        result *= i\n    return result\n\nprint(factorial(5))',
        hints: ['阶乘是 1*2*3*...*n', '可以使用循环或递归'],
        testCases: [
          { input: '5', output: '120' },
          { input: '3', output: '6' }
        ]
      },
      {
        id: 'py-5',
        title: '斐波那契数列',
        description: '编写一个函数，返回第 n 个斐波那契数',
        difficulty: 'medium',
        starterCode: 'def fibonacci(n):\n    # 在这里写下你的代码\n    pass\n\n# 测试\nprint(fibonacci(10))',
        solution: 'def fibonacci(n):\n    if n <= 1:\n        return n\n    a, b = 0, 1\n    for _ in range(2, n + 1):\n        a, b = b, a + b\n    return b\n\nprint(fibonacci(10))',
        hints: ['斐波那契数列: 0, 1, 1, 2, 3, 5, 8...', '每个数是前两个数之和'],
        testCases: [
          { input: '10', output: '55' },
          { input: '6', output: '8' }
        ]
      }
    ]
  },
  {
    id: 'c',
    name: 'C语言',
    icon: '🔧',
    color: 'text-blue-600',
    bgColor: 'bg-blue-100',
    description: '经典的系统级编程语言',
    exercises: [
      {
        id: 'c-1',
        title: 'Hello World',
        description: '编写一个程序，输出 "Hello, World!"',
        difficulty: 'easy',
        starterCode: '#include <stdio.h>\n\nint main() {\n    // 在这里写下你的代码\n    return 0;\n}',
        solution: '#include <stdio.h>\n\nint main() {\n    printf("Hello, World!\\n");\n    return 0;\n}',
        hints: ['使用 printf() 函数输出', '别忘了分号'],
        testCases: [{ input: '', output: 'Hello, World!' }]
      },
      {
        id: 'c-2',
        title: '两数之和',
        description: '编写程序，接收两个整数并输出它们的和',
        difficulty: 'easy',
        starterCode: '#include <stdio.h>\n\nint main() {\n    int a, b;\n    // 在这里写下你的代码\n    return 0;\n}',
        solution: '#include <stdio.h>\n\nint main() {\n    int a = 3, b = 5;\n    printf("%d\\n", a + b);\n    return 0;\n}',
        hints: ['使用 scanf 读取输入或使用变量', '使用 printf 输出结果'],
        testCases: [{ input: '3 5', output: '8' }]
      },
      {
        id: 'c-3',
        title: '判断闰年',
        description: '编写程序判断给定年份是否为闰年',
        difficulty: 'medium',
        starterCode: '#include <stdio.h>\n\nint main() {\n    int year = 2024;\n    // 在这里写下你的代码\n    return 0;\n}',
        solution: '#include <stdio.h>\n\nint main() {\n    int year = 2024;\n    if ((year % 4 == 0 && year % 100 != 0) || (year % 400 == 0)) {\n        printf("闰年\\n");\n    } else {\n        printf("平年\\n");\n    }\n    return 0;\n}',
        hints: ['闰年条件：能被4整除但不能被100整除，或能被400整除', '使用 % 运算符判断整除'],
        testCases: [
          { input: '2024', output: '闰年' },
          { input: '2023', output: '平年' }
        ]
      }
    ]
  },
  {
    id: 'cpp',
    name: 'C++',
    icon: '⚡',
    color: 'text-indigo-600',
    bgColor: 'bg-indigo-100',
    description: '强大的面向对象编程语言',
    exercises: [
      {
        id: 'cpp-1',
        title: 'Hello World',
        description: '编写一个程序，输出 "Hello, World!"',
        difficulty: 'easy',
        starterCode: '#include <iostream>\n\nint main() {\n    // 在这里写下你的代码\n    return 0;\n}',
        solution: '#include <iostream>\n\nint main() {\n    std::cout << "Hello, World!" << std::endl;\n    return 0;\n}',
        hints: ['使用 std::cout 输出', '使用 << 运算符'],
        testCases: [{ input: '', output: 'Hello, World!' }]
      },
      {
        id: 'cpp-2',
        title: '两数之和',
        description: '编写程序，接收两个整数并输出它们的和',
        difficulty: 'easy',
        starterCode: '#include <iostream>\n\nint main() {\n    int a, b;\n    // 在这里写下你的代码\n    return 0;\n}',
        solution: '#include <iostream>\n\nint main() {\n    int a = 3, b = 5;\n    std::cout << a + b << std::endl;\n    return 0;\n}',
        hints: ['使用 std::cin 读取输入', '使用 std::cout 输出'],
        testCases: [{ input: '3 5', output: '8' }]
      },
      {
        id: 'cpp-3',
        title: '交换两个数',
        description: '编写函数交换两个整数的值',
        difficulty: 'medium',
        starterCode: '#include <iostream>\n\nvoid swap(int &a, int &b) {\n    // 在这里写下你的代码\n}\n\nint main() {\n    int x = 5, y = 10;\n    swap(x, y);\n    std::cout << x << " " << y << std::endl;\n    return 0;\n}',
        solution: '#include <iostream>\n\nvoid swap(int &a, int &b) {\n    int temp = a;\n    a = b;\n    b = temp;\n}\n\nint main() {\n    int x = 5, y = 10;\n    swap(x, y);\n    std::cout << x << " " << y << std::endl;\n    return 0;\n}',
        hints: ['使用引用传递参数', '使用临时变量交换'],
        testCases: [{ input: '5 10', output: '10 5' }]
      }
    ]
  },
  {
    id: 'java',
    name: 'Java',
    icon: '☕',
    color: 'text-orange-600',
    bgColor: 'bg-orange-100',
    description: '企业级应用开发的首选语言',
    exercises: [
      {
        id: 'java-1',
        title: 'Hello World',
        description: '编写一个程序，输出 "Hello, World!"',
        difficulty: 'easy',
        starterCode: 'public class Main {\n    public static void main(String[] args) {\n        // 在这里写下你的代码\n    }\n}',
        solution: 'public class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello, World!");\n    }\n}',
        hints: ['使用 System.out.println() 输出', '注意大小写'],
        testCases: [{ input: '', output: 'Hello, World!' }]
      },
      {
        id: 'java-2',
        title: '两数之和',
        description: '编写程序，计算两个整数的和',
        difficulty: 'easy',
        starterCode: 'public class Main {\n    public static void main(String[] args) {\n        int a = 3, b = 5;\n        // 在这里写下你的代码\n    }\n}',
        solution: 'public class Main {\n    public static void main(String[] args) {\n        int a = 3, b = 5;\n        System.out.println(a + b);\n    }\n}',
        hints: ['直接使用 + 运算符', '使用 System.out.println 输出'],
        testCases: [{ input: '', output: '8' }]
      },
      {
        id: 'java-3',
        title: '判断素数',
        description: '编写函数判断一个数是否为素数',
        difficulty: 'medium',
        starterCode: 'public class Main {\n    static boolean isPrime(int n) {\n        // 在这里写下你的代码\n        return false;\n    }\n    \n    public static void main(String[] args) {\n        System.out.println(isPrime(17));\n        System.out.println(isPrime(18));\n    }\n}',
        solution: 'public class Main {\n    static boolean isPrime(int n) {\n        if (n <= 1) return false;\n        for (int i = 2; i <= Math.sqrt(n); i++) {\n            if (n % i == 0) return false;\n        }\n        return true;\n    }\n    \n    public static void main(String[] args) {\n        System.out.println(isPrime(17));\n        System.out.println(isPrime(18));\n    }\n}',
        hints: ['素数是只能被1和自身整除的数', '检查从2到sqrt(n)是否有因子'],
        testCases: [
          { input: '17', output: 'true' },
          { input: '18', output: 'false' }
        ]
      }
    ]
  },
  {
    id: 'sql',
    name: 'SQL',
    icon: '🗄️',
    color: 'text-green-600',
    bgColor: 'bg-green-100',
    description: '数据库查询语言',
    exercises: [
      {
        id: 'sql-1',
        title: '查询所有数据',
        description: '从 employees 表中查询所有员工信息',
        difficulty: 'easy',
        starterCode: '-- 在这里写下你的SQL语句\n',
        solution: 'SELECT * FROM employees;',
        hints: ['使用 SELECT 语句', '* 表示所有列'],
        testCases: []
      },
      {
        id: 'sql-2',
        title: '条件查询',
        description: '查询工资大于 5000 的员工姓名',
        difficulty: 'easy',
        starterCode: '-- 在这里写下你的SQL语句\n',
        solution: 'SELECT name FROM employees WHERE salary > 5000;',
        hints: ['使用 WHERE 子句添加条件', '使用 > 运算符'],
        testCases: []
      },
      {
        id: 'sql-3',
        title: '排序查询',
        description: '按工资从高到低查询员工信息',
        difficulty: 'medium',
        starterCode: '-- 在这里写下你的SQL语句\n',
        solution: 'SELECT * FROM employees ORDER BY salary DESC;',
        hints: ['使用 ORDER BY 排序', 'DESC 表示降序'],
        testCases: []
      },
      {
        id: 'sql-4',
        title: '统计查询',
        description: '查询每个部门的员工数量',
        difficulty: 'medium',
        starterCode: '-- 在这里写下你的SQL语句\n',
        solution: 'SELECT department, COUNT(*) as employee_count FROM employees GROUP BY department;',
        hints: ['使用 COUNT() 函数统计', '使用 GROUP BY 分组'],
        testCases: []
      }
    ]
  }
];

export const getLanguageById = (id: string): Language | undefined => {
  return languages.find(lang => lang.id === id);
};

export const getExerciseById = (languageId: string, exerciseId: string): Exercise | undefined => {
  const language = getLanguageById(languageId);
  return language?.exercises.find(ex => ex.id === exerciseId);
};
