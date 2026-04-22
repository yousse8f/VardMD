# 📊 Accounts & Finance Dashboard - Visual Guide

## 🎨 Complete Visual Reference

---

## 📱 Dashboard Layout

### Desktop View (Full Width)

```
┌────────────────────────────────────────────────────────────────────────────────┐
│                                                                                │
│  ┌─────────────────┐  ┌──────────────────────────────────────────────────┐   │
│  │                 │  │  💰 Accounts & Finance    🔍 [Search...]  🔔  🌙 👤│   │
│  │   ⚕️ VardMD     │  └──────────────────────────────────────────────────┘   │
│  │                 │                                                          │
│  └─────────────────┘  ┌──────────────────────────────────────────────────┐   │
│  ┌─────────────────┐  │                                                  │   │
│  │ 🏥 Lagos General│  │         📊 DASHBOARD CONTENT                     │   │
│  │    Hospital     │  │                                                  │   │
│  │                 │  │  ┌─────────┬─────────┬─────────┬─────────┐      │   │
│  │  📍 Ikeja, Lagos│  │  │Revenue  │Pending  │Payments │Outstanding│   │   │
│  │                 │  │  │₦2.5M    │24       │₦850K    │₦340K     │    │   │
│  │  🏷️ Accounts &   │  │  └─────────┴─────────┴─────────┴─────────┘      │   │
│  │     Finance     │  │                                                  │   │
│  └─────────────────┘  │  Recent Invoices:                                │   │
│                       │  ┌──────────────────────────────────────────┐    │   │
│  ┌─────────────────┐  │  │ INV-001 | Chidinma Okafor    | ₦15,000 │    │   │
│  │ 📊 Dashboard    │  │  │ INV-002 | Adebayo Mensah     | ₦22,500 │    │   │
│  │                 │  │  │ INV-003 | Fatima Ibrahim     | ₦18,000 │    │   │
│  └─────────────────┘  │  └──────────────────────────────────────────┘    │   │
│  ┌─────────────────┐  │                                                  │   │
│  │ 📄 Invoices  24 │  │  Payment Summary Chart:                          │   │
│  │                 │  │  ┌──────────────────────────────────────────┐    │   │
│  └─────────────────┘  │  │     [Bar Chart Shows Here]               │    │   │
│  ┌─────────────────┐  │  │                                          │    │   │
│  │ 💳 Payments  8  │  │  └──────────────────────────────────────────┘    │   │
│  │                 │  │                                                  │   │
│  └─────────────────┘  └──────────────────────────────────────────────────┘   │
│  ┌─────────────────┐                                                         │
│  │ 🛡️ Claims    12 │                                                         │
│  │                 │                                                         │
│  └─────────────────┘                                                         │
│  ┌─────────────────┐                                                         │
│  │ 🔄 Refunds   3  │                                                         │
│  │                 │                                                         │
│  └─────────────────┘                                                         │
│  ┌─────────────────┐                                                         │
│  │ 📊 Reports      │                                                         │
│  │                 │                                                         │
│  └─────────────────┘                                                         │
│                                                                                │
│  ┌─────────────────┐                                                         │
│  │  👤 Adebayo     │                                                         │
│  │  Accounts Off.  │                                                         │
│  │  🔽            │                                                         │
│  └─────────────────┘                                                         │
│                                                                                │
└────────────────────────────────────────────────────────────────────────────────┘
     Sidebar (Fixed)              Content Area (Scrollable)
```

---

### Mobile View (Phone)

```
┌─────────────────────────────────┐
│  ☰  Accounts & Finance  🔔 🌙 👤 │  ← Header (Sticky)
├─────────────────────────────────┤
│                                 │
│  📊 Dashboard Overview          │
│                                 │
│  ┌────────┬────────┐            │
│  │Revenue │Pending │            │
│  │₦2.5M   │  24    │            │
│  └────────┴────────┘            │
│                                 │
│  Recent Activity:               │
│  ┌───────────────────────────┐  │
│  │ Invoice #INV-001          │  │
│  │ Chidinma Okafor           │  │
│  │ ₦15,000                   │  │
│  └───────────────────────────┘  │
│                                 │
│  ┌───────────────────────────┐  │
│  │ Payment Received          │  │
│  │ Adebayo Mensah            │  │
│  │ ₦22,500                   │  │
│  └───────────────────────────┘  │
│                                 │
│  [Content scrolls...]           │
│                                 │
└─────────────────────────────────┘

Tap ☰ to open:

┌───────────────────┐
│  ⚕️ VardMD         │
├───────────────────┤
│  🏥 Lagos General │
│  📍 Ikeja, Lagos  │
│  🏷️ Accounts      │
├───────────────────┤
│  📊 Dashboard     │
│  📄 Invoices  24  │
│  💳 Payments  8   │
│  🛡️ Claims    12  │
│  🔄 Refunds   3   │
│  📊 Reports       │
├───────────────────┤
│  👤 Adebayo       │
│  Accounts Officer │
│  [Sign Out]       │
└───────────────────┘
```

---

## 🎨 Section Views

### 1. Dashboard Section

```
┌────────────────────────────────────────────────┐
│  📊 Dashboard                                  │
├────────────────────────────────────────────────┤
│                                                │
│  Key Metrics (4 Cards):                        │
│  ┌───────┬───────┬───────┬───────┐            │
│  │Total  │Pending│Today's│Outstan│            │
│  │Revenue│Invoic.│Pymts  │ -ding │            │
│  │₦2.5M  │  24   │₦850K  │₦340K  │            │
│  │+12.5% │  -3   │  +8   │  -5   │            │
│  └───────┴───────┴───────┴───────┘            │
│                                                │
│  Recent Invoices:                              │
│  ┌──────────────────────────────────────┐     │
│  │ INV-001  Chidinma Okafor    ₦15,000  │     │
│  │ INV-002  Adebayo Mensah     ₦22,500  │     │
│  │ INV-003  Fatima Ibrahim     ₦18,000  │     │
│  │ INV-004  Emmanuel Obi       ₦30,000  │     │
│  └──────────────────────────────────────┘     │
│                                                │
│  Payment Trends (Chart):                       │
│  ┌──────────────────────────────────────┐     │
│  │  ▆                                   │     │
│  │  █ ▆                                 │     │
│  │  █ █ ▆ ▆                             │     │
│  │  █ █ █ █ ▆                           │     │
│  │ Mon Tue Wed Thu Fri                  │     │
│  └──────────────────────────────────────┘     │
│                                                │
│  Quick Actions:                                │
│  [Create Invoice] [Record Payment] [View...]  │
│                                                │
└────────────────────────────────────────────────┘
```

---

### 2. Invoices Section

```
┌────────────────────────────────────────────────┐
│  📄 Invoices                            Badge:24│
├────────────────────────────────────────────────┤
│                                                │
│  [🔍 Search] [Filter: All ▼] [+ New Invoice]  │
│                                                │
│  ┌──────────────────────────────────────────┐ │
│  │ Invoice #  Patient         Amount  Status│ │
│  ├──────────────────────────────────────────┤ │
│  │ INV-001   Chidinma Okafor  ₦15,000  Paid │ │
│  │ INV-002   Adebayo Mensah   ₦22,500  Pend.│ │
│  │ INV-003   Fatima Ibrahim   ₦18,000  Overd│ │
│  │ INV-004   Emmanuel Obi     ₦30,000  Paid │ │
│  │ INV-005   Grace Udo        ₦12,500  Pend.│ │
│  └──────────────────────────────────────────┘ │
│                                                │
│  Showing 1-5 of 24 invoices                    │
│  [Previous] [1] [2] [3] [4] [Next]            │
│                                                │
└────────────────────────────────────────────────┘
```

---

### 3. Payments Section

```
┌────────────────────────────────────────────────┐
│  💳 Payments                            Badge:8 │
├────────────────────────────────────────────────┤
│                                                │
│  [🔍 Search] [Filter: Pending ▼] [+ Record]   │
│                                                │
│  Pending Payments (8):                         │
│  ┌──────────────────────────────────────────┐ │
│  │ INV-002  Adebayo Mensah   ₦22,500  [Pay]│ │
│  │ INV-005  Grace Udo        ₦12,500  [Pay]│ │
│  │ INV-007  Chukwuemeka Eze  ₦45,000  [Pay]│ │
│  │ INV-009  Ngozi Adeyemi    ₦18,750  [Pay]│ │
│  └──────────────────────────────────────────┘ │
│                                                │
│  Recent Payments:                              │
│  ┌──────────────────────────────────────────┐ │
│  │ PAY-101  Chidinma Okafor  ₦15,000  Card  │ │
│  │ PAY-102  Emmanuel Obi     ₦30,000  Cash  │ │
│  │ PAY-103  Fatima Ibrahim   ₦18,000  HMO   │ │
│  └──────────────────────────────────────────┘ │
│                                                │
└────────────────────────────────────────────────┘
```

---

### 4. Insurance Claims Section

```
┌────────────────────────────────────────────────┐
│  🛡️ Insurance Claims                   Badge:12│
├────────────────────────────────────────────────┤
│                                                │
│  [🔍 Search] [Filter: Active ▼] [+ New Claim] │
│                                                │
│  Active Claims (12):                           │
│  ┌──────────────────────────────────────────┐ │
│  │ CL-001  NHIS  Chidinma O.  ₦15,000  Sub. │ │
│  │ CL-002  Hygeia Emmanuel O. ₦30,000  Pend.│ │
│  │ CL-003  NHIS  Fatima I.    ₦18,000  App. │ │
│  │ CL-004  AIICO Adebayo M.   ₦22,500  Rev. │ │
│  └──────────────────────────────────────────┘ │
│                                                │
│  Claim Status Summary:                         │
│  ┌─────────────────────────────┐              │
│  │ Submitted:    5             │              │
│  │ Pending:      4             │              │
│  │ Approved:     2             │              │
│  │ Under Review: 1             │              │
│  └─────────────────────────────┘              │
│                                                │
└────────────────────────────────────────────────┘
```

---

### 5. Refunds Section

```
┌────────────────────────────────────────────────┐
│  🔄 Refunds                             Badge:3 │
├────────────────────────────────────────────────┤
│                                                │
│  [🔍 Search] [Filter: Pending ▼] [+ New]      │
│                                                │
│  Pending Refunds (3):                          │
│  ┌──────────────────────────────────────────┐ │
│  │ RF-001  Chidinma Okafor  ₦5,000   [Proc.]│ │
│  │ RF-002  Emmanuel Obi     ₦3,500   [Proc.]│ │
│  │ RF-003  Fatima Ibrahim   ₦2,000   [Proc.]│ │
│  └──────────────────────────────────────────┘ │
│                                                │
│  Processed Refunds:                            │
│  ┌──────────────────────────────────────────┐ │
│  │ RF-004  Adebayo Mensah   ₦4,000   Comp.  │ │
│  │ RF-005  Grace Udo        ₦1,500   Comp.  │ │
│  └──────────────────────────────────────────┘ │
│                                                │
│  Total Refunded This Month: ₦16,000            │
│                                                │
└────────────────────────────────────────────────┘
```

---

### 6. Reports Section

```
┌────────────────────────────────────────────────┐
│  📊 Reports                                    │
├────────────────────────────────────────────────┤
│                                                │
│  Financial Reports:                            │
│                                                │
│  ┌────────────────────────┐                   │
│  │ 📄 Revenue Report      │ [Generate] [View] │
│  │    Daily, Weekly,      │                   │
│  │    Monthly summaries   │                   │
│  └────────────────────────┘                   │
│                                                │
│  ┌────────────────────────┐                   │
│  │ 💳 Payment Summary     │ [Generate] [View] │
│  │    Payment methods,    │                   │
│  │    trends, analysis    │                   │
│  └────────────────────────┘                   │
│                                                │
│  ┌────────────────────────┐                   │
│  │ 🛡️ Claims Report       │ [Generate] [View] │
│  │    HMO performance,    │                   │
│  │    approval rates      │                   │
│  └────────────────────────┘                   │
│                                                │
│  ┌────────────────────────┐                   │
│  │ 📈 Analytics Dashboard │ [Open]            │
│  │    Advanced charts     │                   │
│  │    and insights        │                   │
│  └────────────────────────┘                   │
│                                                │
└────────────────────────────────────────────────┘
```

---

## 🎨 Color Scheme

### Primary Colors
```
Navy Blue:    #1e3a8a  ███████  (Sidebar active, buttons)
Light Blue:   #3b82f6  ███████  (Hover states)
Blue Gray:    #64748b  ███████  (Muted text)
```

### Status Colors
```
Success:      #10b981  ███████  (Paid, Approved)
Warning:      #f59e0b  ███████  (Pending)
Danger:       #ef4444  ███████  (Overdue, Rejected)
Info:         #3b82f6  ███████  (Submitted, Processing)
```

### Dark Mode
```
Background:   #0f172a  ███████  (Main background)
Card:         #1e293b  ███████  (Card backgrounds)
Border:       #334155  ███████  (Borders)
Text:         #f1f5f9  ███████  (Primary text)
Muted:        #94a3b8  ███████  (Secondary text)
```

---

## 🎯 Badge Indicators

```
┌─────────────────────┐
│ 📄 Invoices      24 │  ← Pending invoices
└─────────────────────┘

┌─────────────────────┐
│ 💳 Payments       8 │  ← Awaiting payment
└─────────────────────┘

┌─────────────────────┐
│ 🛡️ Claims        12 │  ← Active claims
└─────────────────────┘

┌─────────────────────┐
│ 🔄 Refunds        3 │  ← Pending refunds
└─────────────────────┘
```

---

## 🔄 State Variations

### Active Section (Selected)
```
┌─────────────────────┐
│ ■ Dashboard         │  ← Navy blue background
│                     │     White text
└─────────────────────┘
```

### Inactive Section (Not Selected)
```
┌─────────────────────┐
│ □ Invoices      24  │  ← Transparent background
│                     │     Default text color
└─────────────────────┘
```

### Hover State
```
┌─────────────────────┐
│ ▤ Payments       8  │  ← Light gray background
│                     │     Slight highlight
└─────────────────────┘
```

---

## 📱 Responsive Breakpoints

### Desktop (≥1024px)
- Sidebar: Fixed, always visible
- Content: Full width minus sidebar
- Header: Full width with all actions

### Tablet (768px - 1023px)
- Sidebar: Collapsible
- Content: Full width when sidebar closed
- Header: Condensed with essential actions

### Mobile (<768px)
- Sidebar: Slide-out sheet
- Content: Full width
- Header: Minimal with hamburger menu

---

## 🎨 Icon Legend

```
⚕️  VardMD Logo
🏥  Hospital/Building
📍  Location/Address
🏷️  Badge/Label
📊  Dashboard/Analytics
📄  Invoices/Documents
💳  Payments/Credit Card
🛡️  Insurance/Protection
🔄  Refunds/Return
🔍  Search
🔔  Notifications
🌙  Dark Mode Toggle
👤  User Profile
☰   Menu/Hamburger
✅  Success/Approved
⚠️  Warning/Pending
❌  Error/Rejected
```

---

## 🎯 User Flow Diagram

```
Login to EMR Portal
        ↓
Role Selection Screen
        ↓
[Click "Accounts & Finance"]
        ↓
Accounts Dashboard Loads
        ↓
    ┌───┴───┬───────┬─────────┬─────────┬─────────┐
    ↓       ↓       ↓         ↓         ↓         ↓
Dashboard Invoices Payments Claims  Refunds  Reports
    ↓       ↓       ↓         ↓         ↓         ↓
 [View]  [Create] [Process] [Submit] [Process] [Generate]
    ↓       ↓       ↓         ↓         ↓         ↓
 Metrics  Invoice  Payment   Claim    Refund   Report
 Cards    Form     Form      Form     Form     Viewer
```

---

## ✨ Interactive Elements

### Clickable Areas
```
┌─────────────────────────────────┐
│  [🔍 Search Bar]  ← Click to focus
│  [🔔 Bell Icon]   ← Click for notifications
│  [🌙 Toggle]      ← Click to switch theme
│  [👤 Avatar]      ← Click for user menu
│                                 │
│  [Menu Item]      ← Click to navigate
│  [Badge Count]    ← Visual indicator only
│                                 │
│  [Action Button]  ← Click to perform action
│  [Table Row]      ← Click to view details
└─────────────────────────────────┘
```

---

## 🎨 Final Visual Summary

```
┌──────────────────────────────────────────────────────────────┐
│                    ACCOUNTS & FINANCE DASHBOARD              │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│  ✅ Full sidebar navigation                                  │
│  ✅ 6 main sections with badges                              │
│  ✅ Responsive mobile design                                 │
│  ✅ Dark mode support                                        │
│  ✅ Search functionality                                     │
│  ✅ Notification bell                                        │
│  ✅ User profile dropdown                                    │
│  ✅ VardMD branding                                          │
│  ✅ Hospital information                                     │
│  ✅ Navy blue theme                                          │
│                                                              │
│  Status: ✅ Production Ready                                 │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

---

**Last Updated**: October 23, 2025  
**Version**: 1.0.0  
**Status**: Production Ready
