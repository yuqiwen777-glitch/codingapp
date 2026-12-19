import { languages } from "@/data/exercises";
export function Navbar({
  onNavigate,
}: {
  currentView: string;
  onNavigate: (s: "home") => void;
}) {
  const n = languages
    .flatMap((l) => l.exercises)
    .filter((e) => localStorage.getItem("lab:" + e.id + ":pass")).length;
  return (
    <nav className="flex justify-between items-center px-6 py-4 border-b bg-white">
      <button
        className="font-bold text-violet-700 text-xl"
        onClick={() => onNavigate("home")}
      >
        CodeLab / 首页
      </button>
      <span>在线题已通过 {n} / 9</span>
    </nav>
  );
}
