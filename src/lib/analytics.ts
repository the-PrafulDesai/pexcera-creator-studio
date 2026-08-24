import { db } from "./db";

export async function track(name: string, properties?: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  await db.analyticsEvents.add({ name, properties, timestamp: new Date().toISOString() });
  window.dispatchEvent(new CustomEvent("creator-analytics"));
}
