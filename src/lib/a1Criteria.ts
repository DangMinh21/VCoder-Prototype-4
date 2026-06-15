import { a1CriteriaDefinitions } from "@/content/a1ScoringGuide";
import { A1_LEVEL_META, A1_LEVELS } from "./scoring/a1ComputeLevel";

export const A1_CRITERIA = a1CriteriaDefinitions.map((criterion) => ({
  id: criterion.id,
  label: criterion.shortLabel,
  description: criterion.description
}));

export { A1_LEVEL_META, A1_LEVELS };
