import { useEffect, useRef, useState } from "react";
import { execute } from "./runner";
import type { Exercise } from "@/data/exercises";
import { Button } from "@/components/ui/button";
type Props = { exercise: Exercise; language: string; onBack: () => void };
export function CodeEditor({ exercise: e, language, onBack }: Props) {
  const key = "lab:" + e.id;
  const [code, setCode] = useState(
    () => localStorage.getItem(key) ?? e.starterCode,
  );
  const [output, show] = useState("");
  const [busy, setBusy] = useState(false);
  const stop = useRef(() => {});
  useEffect(() => () => stop.current(), []);
  const online = ["python", "sql"].includes(language);
  const extension = language === "python" ? "py" : language;
  async function run() {
    setBusy(true);
    show("正在加载浏览器运行环境并逐项测试…");
    const extra: Record<string, string[][]> = {
      "py-2": [
        ["-1, 1", "0"],
        ["0, -3", "-3"],
      ],
      "py-3": [
        ["0", "偶数"],
        ["-3", "奇数"],
      ],
      "py-4": [
        ["0", "1"],
        ["1", "1"],
      ],
      "py-5": [
        ["0", "0"],
        ["1", "1"],
      ],
    };
    const cases = [
      ...(e.testCases ?? []),
      ...(extra[e.id] || []).map(([input, output]) => ({ input, output })),
    ];
    const task = execute({ id: e.id, code, solution: e.solution, cases });
    stop.current = task.cancel;
    try {
      const results = await task.promise;
      const count = results.filter((x) => x.actual === x.expected).length;
      if (count === results.length) localStorage.setItem(key + ":pass", "1");
      show(
        "通过 " +
          count +
          " / " +
          results.length +
          "\n\n" +
          results
            .map((x) =>
              [
                x.actual === x.expected ? "✓" : "×",
                x.input || "标准输出",
                "\n期望 " + x.expected,
                "\n实际 " + x.actual,
              ].join(" "),
            )
            .join("\n\n"),
      );
    } catch (err) {
      show(String(err));
    } finally {
      setBusy(false);
    }
  }
  function edit(v: string) {
    setCode(v);
    localStorage.setItem(key, v);
    show("");
  }
  function download() {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([code]));
    a.download = "Main." + extension;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }
  return (
    <main className="max-w-6xl mx-auto p-5">
      <Button variant="outline" onClick={onBack}>
        ← {language} 题库
      </Button>
      <div className="grid lg:grid-cols-5 gap-6 mt-5">
        <section className="lg:col-span-2 space-y-5">
          <h1 className="text-3xl font-bold">{e.title}</h1>
          <p>{e.description}</p>
          {language === "sql" && (
            <p>
              employees(name TEXT, salary INTEGER, department TEXT) ·
              SQLite，在两份独立数据上校验。排序题要求行序，其余按行多重集比较。
            </p>
          )}
          {e.testCases?.map((t) => (
            <pre key={t.input} className="bg-violet-50 p-3 rounded-lg">
              {t.input || "stdout"} → {t.output}
            </pre>
          ))}
          <details>
            <summary>逐步提示</summary>
            {e.hints.map((h) => (
              <p key={h}>{h}</p>
            ))}
          </details>
          <details>
            <summary>参考解法</summary>
            <pre className="whitespace-pre-wrap">{e.solution}</pre>
          </details>
          <p className="text-sm text-gray-600">
            {online
              ? "仅运行自己信任的代码。首次运行需下载 WebAssembly，限时 45 秒。函数题请保留函数名，系统直接调用函数。"
              : "本题请下载源码，使用本地编译器运行。调整程序中的示例参数后逐一核对输出。"}
          </p>
        </section>
        <section className="lg:col-span-3 space-y-4">
          <textarea
            aria-label="源代码"
            className="rounded-xl bg-slate-950 text-teal-100 font-mono text-sm p-5 w-full min-h-72"
            spellCheck={false}
            value={code}
            disabled={busy}
            onChange={(x) => edit(x.target.value)}
            onKeyDown={(x) => {
              if (x.key === "Tab") {
                x.preventDefault();
                const t = x.currentTarget,
                  i = t.selectionStart;
                edit(code.slice(0, i) + "    " + code.slice(t.selectionEnd));
                requestAnimationFrame(() => t.setSelectionRange(i + 4, i + 4));
              }
            }}
          />
          <div className="flex flex-wrap gap-2">
            {online ? (
              <Button onClick={() => (busy ? stop.current() : run())}>
                {busy ? "停止" : "运行测试"}
              </Button>
            ) : (
              <code>
                {
                  {
                    c: "gcc Main.c -o main",
                    cpp: "g++ Main.cpp -o main",
                    java: "javac Main.java && java Main",
                  }[language]
                }
              </code>
            )}
            <Button variant="outline" onClick={download}>
              下载源码
            </Button>
            <Button
              disabled={busy}
              variant="outline"
              onClick={() => confirm("恢复初始代码？") && edit(e.starterCode)}
            >
              重置
            </Button>
          </div>
          <pre
            className="bg-white border rounded-xl p-4 whitespace-pre-wrap break-all"
            aria-live="polite"
          >
            {output || "草稿自动保存在本机"}
          </pre>
        </section>
      </div>
    </main>
  );
}
