import { AppProvider } from "../AppProvider";
import { RoleBasedDashboardRouter } from "./RoleBasedDashboardRouter";

/**
 * Quick Test Component
 * 
 * TO USE:
 * 1. In App.tsx, temporarily replace the default export with:
 *    export { QuickRoleTest as default } from './components/emr/QuickRoleTest';
 * 
 * 2. Or add a test route/button that renders this component
 * 
 * This will show you the role selection screen immediately without needing to sign in
 */
export function QuickRoleTest() {
  return (
    <AppProvider>
      <div className="min-h-screen bg-background">
        <RoleBasedDashboardRouter />
      </div>
    </AppProvider>
  );
}
