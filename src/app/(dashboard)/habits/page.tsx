import { getHabits } from "@/app/actions/habits";
import HabitsClient from "./HabitsClient";

export default async function HabitsPage() {
  const habits = await getHabits();
  
  return (
    <HabitsClient initialHabits={habits} />
  );
}
