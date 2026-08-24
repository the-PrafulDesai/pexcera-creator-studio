export type Difficulty = "Beginner" | "Intermediate" | "Advanced";

export type Opportunity = {
  id: string;
  topic: string;
  category: string;
  difficulty: Difficulty;
  demand: number;
  coverage: number;
  priority: number;
  effort: number;
  grantMin: number;
  grantMax: number;
  deadline: string;
  creators: number;
  creatorFit: number;
  overview: string;
  rationale: string;
  persona: string;
  prerequisites: string[];
  outcomes: string[];
  format: string;
  related: string[];
};

export type LessonSection = {
  id: string;
  type: "hook" | "objective" | "concept" | "example" | "activity" | "quiz" | "summary" | "resources";
  title: string;
  content: string;
};

export type LessonDraft = {
  id: string;
  opportunityId: string;
  title: string;
  topic: string;
  learner: string;
  difficulty: Difficulty;
  duration: number;
  objective: string;
  format: string;
  sections: LessonSection[];
  step: number;
  status: "Draft" | "Changes requested" | "Under review" | "Published";
  updatedAt: string;
  aiProvider: "Demo AI" | "Local AI";
};

export type AnalyticsEvent = { id?: number; name: string; timestamp: string; properties?: Record<string, unknown> };
