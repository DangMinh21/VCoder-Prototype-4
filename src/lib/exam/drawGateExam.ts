import type { DrawnGateQuestion, GateDifficulty, GateQuestion } from "@/content/types";

type GateAttempt = {
  questions: DrawnGateQuestion[];
  threshold: number;
  passScore: number;
};

const hashSeed = (seed: string) => {
  let hash = 2166136261;
  for (const char of seed) {
    hash ^= char.charCodeAt(0);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
};

const rng = (seed: string) => {
  let state = hashSeed(seed) || 1;
  return () => {
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    return ((state >>> 0) % 100000) / 100000;
  };
};

const shuffle = <T>(items: T[], random: () => number) => {
  const output = [...items];
  for (let index = output.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(random() * (index + 1));
    [output[index], output[swapIndex]] = [output[swapIndex], output[index]];
  }
  return output;
};

const TARGET: Record<GateDifficulty, number> = {
  easy: 3,
  medium: 4,
  hard: 3
};

export function drawGateExam(bank: GateQuestion[], seed = `${Date.now()}`): GateAttempt {
  const random = rng(seed);
  const selected = new Map<string, GateQuestion>();

  for (const criterion of ["C1", "C2", "C3", "C4", "C5"] as const) {
    const pool = shuffle(bank.filter((item) => item.criterion === criterion), random);
    const first = pool[0];
    if (first) selected.set(first.id, first);
  }

  for (const difficulty of ["easy", "medium", "hard"] as const) {
    while ([...selected.values()].filter((item) => item.difficulty === difficulty).length < TARGET[difficulty]) {
      const pool = shuffle(bank.filter((item) => item.difficulty === difficulty && !selected.has(item.id)), random);
      const next = pool[0];
      if (!next) break;
      selected.set(next.id, next);
    }
  }

  while (selected.size < 10) {
    const pool = shuffle(bank.filter((item) => !selected.has(item.id)), random);
    const next = pool[0];
    if (!next) break;
    selected.set(next.id, next);
  }

  const questions = shuffle([...selected.values()], random)
    .slice(0, 10)
    .map((question) => {
      const options = shuffle(question.options, random);
      return {
        ...question,
        options,
        correctOptionIndex: options.findIndex((option) => option.isCorrect)
      };
    });

  return {
    questions,
    threshold: 80,
    passScore: 8
  };
}
