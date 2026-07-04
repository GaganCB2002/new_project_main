import { getDailyPlan } from "@/app/actions/planner";
import PlannerClient from "./PlannerClient";

export default async function PlannerPage() {
  const dateStr = new Date().toISOString();
  const plan = await getDailyPlan(dateStr);
  
  let initialSchedule = null;
  if (plan && plan.schedule) {
    try {
      initialSchedule = JSON.parse(plan.schedule);
    } catch (e) {
      console.error("Failed to parse schedule JSON", e);
    }
  }

  return <PlannerClient initialSchedule={initialSchedule} dateStr={dateStr} />;
}
