import { RoleBasedDashboardRouter } from "./RoleBasedDashboardRouter";

/**
 * Demo component to show the Role Selection screen
 * This simulates a logged-in EMR user who needs to select their role
 */
export function RoleSelectionDemo() {
  return (
    <div className="min-h-screen bg-background">
      <RoleBasedDashboardRouter />
    </div>
  );
}
