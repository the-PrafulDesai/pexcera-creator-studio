import Dexie, { type EntityTable } from "dexie";
import type { AnalyticsEvent, LessonDraft, Opportunity } from "./types";
import { opportunities, seedDrafts } from "./data";

export type Creator = { id: string; name: string; level: string; learners: number; published: number; rating: number; grants: number; onboardingComplete: boolean };
export type Submission = { id: string; lessonId: string; title: string; status: string; createdAt: string };
export type SavedOpportunity = { opportunityId: string; savedAt: string };
export type ReviewFeedback = { id: string; lessonId: string; message: string; reviewer: string; createdAt: string; resolved: boolean };

class CreatorStudioDB extends Dexie {
  creators!: EntityTable<Creator,"id">;
  opportunities!: EntityTable<Opportunity,"id">;
  savedOpportunities!: EntityTable<SavedOpportunity,"opportunityId">;
  lessonDrafts!: EntityTable<LessonDraft,"id">;
  submissions!: EntityTable<Submission,"id">;
  reviewFeedback!: EntityTable<ReviewFeedback,"id">;
  analyticsEvents!: EntityTable<AnalyticsEvent,"id">;
  constructor() {
    super("PexceraCreatorStudio");
    this.version(1).stores({ creators:"id", opportunities:"id, category, difficulty", savedOpportunities:"opportunityId", lessonDrafts:"id, opportunityId, status, updatedAt", submissions:"id, lessonId, status", reviewFeedback:"id, lessonId, resolved", analyticsEvents:"++id, name, timestamp" });
    this.version(2).stores({ creators:"id", opportunities:"id, category, difficulty", savedOpportunities:"opportunityId", lessonDrafts:"id, opportunityId, status, updatedAt", submissions:"id, lessonId, status, createdAt", reviewFeedback:"id, lessonId, resolved", analyticsEvents:"++id, name, timestamp" });
  }
}

export const db = new CreatorStudioDB();

export async function seedDatabase(force = false) {
  if (force) await db.delete().then(() => db.open());
  if (await db.creators.count()) return;
  await db.transaction("rw", db.creators, db.opportunities, db.lessonDrafts, db.submissions, db.reviewFeedback, async () => {
    await db.creators.put({ id:"aisha", name:"Aisha", level:"Emerging Educator", learners:2480, published:4, rating:4.7, grants:8500, onboardingComplete:true });
    await db.opportunities.bulkPut(opportunities);
    await db.lessonDrafts.bulkPut(seedDrafts);
    await db.submissions.bulkPut([
      { id:"PEX-240817-A7F", lessonId:"lesson-agents", title:"Tool-Using AI Agents", status:"Under review", createdAt:"2026-08-17T10:00:00.000Z" },
      { id:"PEX-240812-C3K", lessonId:"lesson-prompt", title:"Design Better Prompts", status:"Changes requested", createdAt:"2026-08-12T10:00:00.000Z" },
    ]);
    await db.reviewFeedback.put({ id:"feedback-1", lessonId:"lesson-prompt", message:"Add a worked comparison that shows why the revised prompt performs better.", reviewer:"Curriculum reviewer", createdAt:"2026-08-23T11:30:00.000Z", resolved:false });
  });
}
