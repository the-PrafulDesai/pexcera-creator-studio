import { seededSections } from "./data";
import type { LessonSection } from "./types";

export type GenerationResult = { sections: LessonSection[]; provider: "Demo AI" | "Local AI"; note?: string };
export interface LessonAIProvider { name: "Demo AI" | "Local AI"; generate(topic: string): Promise<GenerationResult> }

export class DemoAIProvider implements LessonAIProvider {
  name = "Demo AI" as const;
  async generate(topic: string): Promise<GenerationResult> { await new Promise(r=>setTimeout(r,550)); return { sections:seededSections(topic), provider:this.name }; }
}

export class LocalAIProvider implements LessonAIProvider {
  name = "Local AI" as const;
  async generate(topic: string): Promise<GenerationResult> {
    if (!("gpu" in navigator)) return { sections:seededSections(topic), provider:"Demo AI", note:"WebGPU is unavailable, so generation continued instantly in demo mode." };
    // WebLLM is intentionally lazy-loaded only after explicit local-AI intent. Model download is never required for the prototype journey.
    try { await import("@mlc-ai/web-llm"); return { sections:seededSections(topic), provider:"Local AI", note:"Local AI capability detected; the prototype uses the deterministic lesson fixture to avoid a mandatory model download." }; }
    catch { return { sections:seededSections(topic), provider:"Demo AI", note:"Local AI could not initialize, so generation continued in demo mode." }; }
  }
}
