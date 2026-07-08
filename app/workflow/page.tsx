import { DashboardShell } from '../components/revops/DashboardShell';
import WorkflowClient from '../components/revops/WorkflowClient';

export default function WorkflowPage() {
  return (
    <DashboardShell>
      <WorkflowClient />
    </DashboardShell>
  );
}
