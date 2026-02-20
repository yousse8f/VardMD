import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import {
  DollarSign,
  FileText,
  CreditCard,
  Shield,
  RefreshCw,
  BarChart3,
  Bell,
  Settings as SettingsIcon
} from "lucide-react";
import { AccountsDashboard } from "./AccountsDashboard";
import { AccountsInvoices } from "./AccountsInvoices";
import { AccountsPayments } from "./AccountsPayments";
import { InsuranceClaims } from "./InsuranceClaims";
import { AccountsRefunds } from "./AccountsRefunds";
import { AccountsReports } from "./AccountsReports";

type AccountsTab = 'dashboard' | 'invoices' | 'payments' | 'claims' | 'refunds' | 'reports';

export function AccountsPortal() {
  const [activeTab, setActiveTab] = useState<AccountsTab>('dashboard');

  return (
    <div className="flex flex-col h-full">
      {/* Page Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-2">
          <div className="h-8 w-8 rounded-lg bg-[#1e3a8a]/10 dark:bg-[#1e3a8a]/30 flex items-center justify-center">
            <DollarSign className="h-5 w-5 text-[#1e3a8a] dark:text-blue-400" />
          </div>
          <div>
            <h2 className="text-2xl font-semibold">Accounts & Finance</h2>
            <p className="text-sm text-muted-foreground">Billing & Revenue Management</p>
          </div>
        </div>
      </div>

      {/* Tabs Navigation */}
      <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as AccountsTab)} className="w-full flex-1 flex flex-col">
        <TabsList className="w-full justify-start h-12 bg-transparent border-b border-border rounded-none p-0 gap-1 mb-6">
          <TabsTrigger 
            value="dashboard" 
            className="relative h-full rounded-none border-b-2 border-transparent data-[state=active]:border-[#1e3a8a] data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-[#1e3a8a] dark:data-[state=active]:text-blue-400 px-6"
          >
            <DollarSign className="h-4 w-4 mr-2" />
            Dashboard
          </TabsTrigger>
          <TabsTrigger 
            value="invoices" 
            className="relative h-full rounded-none border-b-2 border-transparent data-[state=active]:border-[#1e3a8a] data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-[#1e3a8a] dark:data-[state=active]:text-blue-400 px-6"
          >
            <FileText className="h-4 w-4 mr-2" />
            Invoices
            <Badge variant="secondary" className="ml-2 bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300">24</Badge>
          </TabsTrigger>
          <TabsTrigger 
            value="payments" 
            className="relative h-full rounded-none border-b-2 border-transparent data-[state=active]:border-[#1e3a8a] data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-[#1e3a8a] dark:data-[state=active]:text-blue-400 px-6"
          >
            <CreditCard className="h-4 w-4 mr-2" />
            Payments
            <Badge variant="secondary" className="ml-2 bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300">8</Badge>
          </TabsTrigger>
          <TabsTrigger 
            value="claims" 
            className="relative h-full rounded-none border-b-2 border-transparent data-[state=active]:border-[#1e3a8a] data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-[#1e3a8a] dark:data-[state=active]:text-blue-400 px-6"
          >
            <Shield className="h-4 w-4 mr-2" />
            Insurance Claims
            <Badge variant="secondary" className="ml-2 bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300">12</Badge>
          </TabsTrigger>
          <TabsTrigger 
            value="refunds" 
            className="relative h-full rounded-none border-b-2 border-transparent data-[state=active]:border-[#1e3a8a] data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-[#1e3a8a] dark:data-[state=active]:text-blue-400 px-6"
          >
            <RefreshCw className="h-4 w-4 mr-2" />
            Refunds
            <Badge variant="secondary" className="ml-2 bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300">3</Badge>
          </TabsTrigger>
          <TabsTrigger 
            value="reports" 
            className="relative h-full rounded-none border-b-2 border-transparent data-[state=active]:border-[#1e3a8a] data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-[#1e3a8a] dark:data-[state=active]:text-blue-400 px-6"
          >
            <BarChart3 className="h-4 w-4 mr-2" />
            Reports
          </TabsTrigger>
        </TabsList>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto">
          <TabsContent value="dashboard" className="mt-0 h-full">
            <AccountsDashboard />
          </TabsContent>

          <TabsContent value="invoices" className="mt-0 h-full">
            <AccountsInvoices />
          </TabsContent>

          <TabsContent value="payments" className="mt-0 h-full">
            <AccountsPayments />
          </TabsContent>

          <TabsContent value="claims" className="mt-0 h-full">
            <InsuranceClaims />
          </TabsContent>

          <TabsContent value="refunds" className="mt-0 h-full">
            <AccountsRefunds />
          </TabsContent>

          <TabsContent value="reports" className="mt-0 h-full">
            <AccountsReports />
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}
