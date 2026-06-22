import { AppNav } from "@/components/AppNav";
import { DashboardShell } from "@/components/DashboardShell";
import { DisclaimerBanner } from "@/components/DisclaimerBanner";
import { generateMockReport } from "@/lib/report";

export default function DashboardPage() {
  const report = generateMockReport();

  return (
    <>
      <AppNav />
      <DashboardShell report={report} />
      <DisclaimerBanner compact />
    </>
  );
}
