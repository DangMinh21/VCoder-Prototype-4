import { A1_LEVEL_META, A1_LEVELS } from "@/lib/a1Criteria";
import type { A1Level } from "@/lib/judge/types";

export function LevelProgress({ level }: { level: A1Level }) {
  const activeIndex = A1_LEVEL_META[level].index;
  return (
    <div>
      <div className="relative h-3 overflow-hidden rounded-full bg-slate-200">
        <div className="h-full rounded-full bg-brand" style={{ width: `${(activeIndex / 4) * 100}%` }} />
        <div className="absolute left-1/2 top-0 h-full w-1 bg-amber-500" title="Ngưỡng tốt nghiệp L2" />
      </div>
      <div className="mt-3 grid grid-cols-5 text-center text-xs font-semibold text-muted">
        {A1_LEVELS.map((item) => (
          <span key={item} className={A1_LEVEL_META[item].index <= activeIndex ? "text-brand" : ""}>
            {item}
          </span>
        ))}
      </div>
      <div className="mt-2 text-center text-xs text-amber-700">Graduation marker: L2</div>
    </div>
  );
}
