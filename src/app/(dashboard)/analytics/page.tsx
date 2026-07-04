import { getSystemLogs } from "@/app/actions/analytics";
import AnalyticsClient from "./AnalyticsClient";

export default async function AnalyticsPage() {
  const systemLogs = await getSystemLogs();
  
  return (
    <AnalyticsClient systemLogs={systemLogs} />
  );
}
