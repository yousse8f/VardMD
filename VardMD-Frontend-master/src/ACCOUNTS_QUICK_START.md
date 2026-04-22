# 🚀 Accounts & Finance Dashboard - Quick Start Guide

## ⚡ TL;DR

Accounts & Finance is now a **standalone role-based dashboard** with sidebar navigation, just like Doctor and Nurse dashboards!

---

## 🎯 How to Access

### For Users
1. Login to **EMR Portal**
2. Select **"Accounts & Finance"** role card
3. ✅ Full dashboard loads with sidebar menu

### For Developers
```typescript
// Import the dashboard
import { EMRAccountsDashboard } from "./components/emr/dashboards/EMRAccountsDashboard";

// Render it
<EMRAccountsDashboard />
```

---

## 📊 Dashboard Sections

| Section | Icon | Badge | Description |
|---------|------|-------|-------------|
| **Dashboard** | 📊 | - | Overview & key metrics |
| **Invoices** | 📄 | 24 | Patient billing & invoices |
| **Payments** | 💳 | 8 | Payment processing |
| **Insurance Claims** | 🛡️ | 12 | HMO claim management |
| **Refunds** | 🔄 | 3 | Refund requests |
| **Reports** | 📊 | - | Financial analytics |

---

## 🎨 Visual Layout

```
┌──────────────┬─────────────────────────────────────┐
│  SIDEBAR     │  HEADER                             │
│              ├─────────────────────────────────────┤
│ VardMD Logo  │                                     │
│              │  CONTENT AREA                       │
│ Hospital     │                                     │
│ Info         │  Current section displays here      │
│              │                                     │
│ Navigation:  │  - Dashboard metrics                │
│ ├ Dashboard  │  - Invoice lists                    │
│ ├ Invoices   │  - Payment forms                    │
│ ├ Payments   │  - Claims management                │
│ ├ Claims     │  - Refund processing                │
│ ├ Refunds    │  - Financial reports                │
│ └ Reports    │                                     │
│              │                                     │
│ User Profile │                                     │
└──────────────┴─────────────────────────────────────┘
```

---

## 🔧 Key Features

✅ **Sidebar Navigation** - Fixed left menu with all sections  
✅ **Badge Counts** - Real-time pending item indicators  
✅ **Responsive Design** - Works on desktop, tablet, and mobile  
✅ **Dark Mode** - Full dark mode support  
✅ **Search Bar** - Global search in header  
✅ **Notifications** - Bell icon for alerts  
✅ **User Menu** - Profile, settings, and sign out  
✅ **Navy Blue Theme** - Matches app design system  

---

## 📱 Mobile Experience

**Mobile Menu**: Tap hamburger (☰) icon to open sidebar sheet

```
Mobile Header:
┌─────────────────────────────┐
│ ☰  Accounts & Finance  🔔 👤│
└─────────────────────────────┘

Sidebar Sheet (slides from left):
┌─────────────────┐
│ VardMD Logo     │
├─────────────────┤
│ Hospital Info   │
├─────────────────┤
│ 📊 Dashboard    │
│ 📄 Invoices 24  │
│ 💳 Payments 8   │
│ 🛡️ Claims 12    │
│ 🔄 Refunds 3    │
│ 📊 Reports      │
├─────────────────┤
│ 👤 User Profile │
└─────────────────┘
```

---

## 🎯 Navigation Guide

### Click Sidebar Items
```
Dashboard ────────→ Overview page
Invoices ─────────→ Invoice management
Payments ─────────→ Payment processing
Insurance Claims ─→ HMO claims
Refunds ──────────→ Refund handling
Reports ──────────→ Financial reports
```

### Active Section
- **Highlighted** in navy blue (#1e3a8a)
- **White text** on blue background
- **Badge** shows white on blue if active

---

## 🔐 Role Access

### Available to:
- ✅ Accounts Officers
- ✅ Finance Managers
- ✅ Billing Clerks
- ✅ Insurance Coordinators
- ✅ Hospital Administrators

### Not available in:
- ❌ EMR Admin Portal (removed)
- ❌ Doctor Dashboard
- ❌ Nurse Dashboard
- ❌ Other EMR roles

---

## 🆕 What's Different?

### Before (Tab-based in EMR Admin)
```
EMR Admin Portal
└── Accounts & Finance (tab)
    ├── Dashboard (tab)
    ├── Invoices (tab)
    ├── Payments (tab)
    ├── Claims (tab)
    ├── Refunds (tab)
    └── Reports (tab)
```

### After (Standalone Dashboard)
```
EMR Role Selection
└── Accounts & Finance (role card)
    └── Full Dashboard
        ├── Sidebar Menu
        ├── Dashboard (section)
        ├── Invoices (section)
        ├── Payments (section)
        ├── Claims (section)
        ├── Refunds (section)
        └── Reports (section)
```

---

## 💡 Quick Tips

1. **Badge Numbers**
   - Invoices: 24 pending
   - Payments: 8 to process
   - Claims: 12 active
   - Refunds: 3 pending

2. **Active Section**
   - Always shown in navy blue
   - Current page title in header

3. **Mobile Access**
   - Tap ☰ for menu
   - Swipe to close
   - All features available

4. **Dark Mode**
   - Toggle in header
   - Persists across sessions
   - Works in all sections

5. **Sign Out**
   - Click user avatar
   - Select "Sign Out"
   - Or use mobile menu

---

## 🐛 Troubleshooting

### Issue: Can't see Accounts role
**Solution**: Contact admin to assign "Accounts & Finance" role

### Issue: Accounts still in EMR Admin
**Solution**: Clear browser cache and refresh

### Issue: Badge counts not showing
**Solution**: Check data connection and reload

### Issue: Mobile menu won't open
**Solution**: Try clicking hamburger icon again or refresh page

---

## 📞 Support

Need help?
- Check full documentation: `/ACCOUNTS_STANDALONE_TRANSFORMATION.md`
- Review test credentials: `/test-credentials.md`
- Contact system administrator

---

## ✅ Quick Checklist

Before using Accounts Dashboard:
- [ ] Logged into EMR Portal
- [ ] "Accounts & Finance" role assigned
- [ ] Role card visible in selection screen
- [ ] Can access all 6 sections
- [ ] Badge counts displaying
- [ ] Mobile menu works
- [ ] Dark mode toggles properly

---

**Version**: 1.0.0  
**Last Updated**: October 23, 2025  
**Status**: ✅ Production Ready
