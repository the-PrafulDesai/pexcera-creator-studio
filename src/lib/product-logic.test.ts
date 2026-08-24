import { describe, expect, it } from "vitest";
import { opportunities, opportunityScore, seedDrafts } from "./data";
import { evaluateReadiness, readinessScore } from "./readiness";

describe("opportunity scoring",()=>{
  it("uses the disclosed prototype formula",()=>{
    const o=opportunities[0];
    expect(opportunityScore(o)).toBe(Math.round(o.demand*.4+(100-o.coverage)*.3+o.priority*.2+o.creatorFit*.1));
  });
  it("ranks a high-demand, high-gap topic above a well-covered topic",()=>{
    expect(opportunityScore(opportunities.find(o=>o.id==="rag")!)).toBeGreaterThan(opportunityScore(opportunities.find(o=>o.id==="prompt-engineering")!));
  });
});

describe("content readiness",()=>{
  it("passes the complete seeded lesson and totals to 100",()=>{
    const draft=seedDrafts[0];
    expect(evaluateReadiness(draft).every(check=>check.passed)).toBe(true);
    expect(readinessScore(draft)).toBe(100);
  });
  it("drops when practical application and knowledge checks are missing",()=>{
    const draft={...seedDrafts[0],sections:seedDrafts[0].sections.filter(s=>!["example","activity","quiz"].includes(s.type))};
    const checks=evaluateReadiness(draft);
    expect(checks.find(c=>c.key==="practical")?.passed).toBe(false);
    expect(checks.find(c=>c.key==="checks")?.passed).toBe(false);
    expect(readinessScore(draft)).toBeLessThanOrEqual(75);
  });
});
