# 🎨 Visual Guide: Role-Based Dashboards

## 🖼️ What You'll See (Screen Layouts)

### 1️⃣ ROLE SELECTION SCREEN

```
┌─────────────────────────────────────────────────────────────┐
│                     ROLE SELECTION CARD                      │
│                                                               │
│                         👤 User Icon                         │
│              Welcome, Dr. Adebayo Okonkwo                    │
│       Select your role to access your personalized dashboard │
│                                                               │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │              │  │              │  │              │      │
│  │   🩺 Doctor  │  │  ❤️  Nurse   │  │ 💊 Pharmacist│      │
│  │              │  │              │  │              │      │
│  │ Consultations│  │ Vitals &     │  │ Prescription │      │
│  │ prescriptions│  │ triage care  │  │  handling    │      │
│  │   & patient  │  │ and clinical │  │  & drug      │      │
│  │  management  │  │   support    │  │  inventory   │      │
│  │              │  │              │  │              │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│                                                               │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │              │  │              │  │              │      │
│  │🧪 Laboratory │  │ 📷 Radiology │  │  🏢 Admin    │      │
│  │              │  │              │  │              │      │
│  │  Lab orders  │  │   Imaging    │  │ Management   │      │
│  │     test     │  │  workflows   │  │   access     │      │
│  │  processing  │  │   & report   │  │ and system   │      │
│  │  & results   │  │   uploads    │  │     admin    │      │
│  │              │  │              │  │              │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

### 2️⃣ DOCTOR DASHBOARD

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ SIDEBAR                 │           HEADER & CONTENT                        │
├─────────────────────────┼───────────────────────────────────────────────────┤
│                         │                                                   │
│  🏥 VardMD              │  🏥 Logo  |  🔍 Search  |  🌙  🔔  👤 Dr. Adebayo│
│                         │                                                   │
│  Lagos General Hospital │───────────────────────────────────────────────────│
│  📍 Ikeja, Lagos        │                                                   │
│  [Doctor Portal]        │  Welcome back, Dr. Adebayo                        │
│                         │  Here's your overview for today                   │
│ ─────────────────────── │                                                   │
│                         │  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐│
│  ⚡ Dashboard           │  │TODAY'S      │ │PENDING      │ │FOLLOW-UP    ││
│  👥 My Patients         │  │APPOINTMENTS │ │RESULTS      │ │REMINDERS    ││
│  🚨 Emergency Queue [2] │  │             │ │             │ │             ││
│  🧪 Orders & Results    │  │     12      │ │      5      │ │      3      ││
│  💊 Prescriptions       │  │             │ │             │ │             ││
│  📹 Telemedicine        │  │ 8 Physical  │ │Lab & Imaging│ │Due this week││
│  🔔 Tasks & Notif.      │  │ 4 Video     │ │             │ │             ││
│  ⚙️  Settings           │  └─────────────┘ └─────────────┘ └─────────────┘│
│                         │                                                   │
│ ─────────────────────── │  ┌─────────────┐                                 │
│                         │  │EMERGENCY    │  ← Pulsing red animation        │
│  Signed in as           │  │QUEUE        │                                 │
│  👤 Dr. Adebayo Okonkwo│  │             │                                 │
│     Doctor              │  │      2      │                                 │
│                         │  │             │                                 │
│                         │  │Awaiting     │                                 │
│                         │  │consultation │                                 │
│                         │  │             │                                 │
│                         │  │[View Queue] │                                 │
│                         │  └─────────────┘                                 │
│                         │                                                   │
│                         │  QUICK ACTIONS                                    │
│                         │  ┌───────┐ ┌───────┐ ┌───────┐ ┌───────┐       │
│                         │  │Start  │ │View   │ │Presc- │ │  My   │       │
│                         │  │Consul-│ │Results│ │ription│ │Patient│       │
│                         │  │tation │ │       │ │   s   │ │   s   │       │
│                         │  └───────┘ └───────┘ └───────┘ └───────┘       │
│                         │                                                   │
└─────────────────────────┴───────────────────────────────────────────────────┘
```

### 3️⃣ NURSE DASHBOARD

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ SIDEBAR                 │           HEADER & CONTENT                        │
├─────────────────────────┼───────────────────────────────────────────────────┤
│                         │                                                   │
│  🏥 VardMD              │  🏥 Logo  |  🔍 Search  |  🌙  🔔  👤 Nurse Amaka │
│                         │                                                   │
│  Lagos General Hospital │───────────────────────────────────────────────────│
│  📍 Ikeja, Lagos        │                                                   │
│  [Nurse Portal]         │  Welcome back, Nurse Amaka                        │
│                         │  Your nursing station overview                    │
│ ─────────────────────── │                                                   │
│                         │  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐│
│  ⚡ Dashboard           │  │PATIENT      │ │ASSIGNED     │ │NEW DOCTOR   ││
│  🌡️  Patient Intake    │  │QUEUE        │ │PROCEDURES   │ │ORDERS       ││
│  ❤️  Clinical Support   │  │             │ │             │ │             ││
│  📋 Orders & Results    │  │     15      │ │      8      │ │      6      ││
│  🚨 Emergency & Triage  │  │             │ │             │ │             ││
│  🔔 Tasks & Notif.      │  │Today's      │ │Pending      │ │Requires     ││
│  ⚙️  Settings           │  │appointments │ │completion   │ │attention    ││
│                         │  └─────────────┘ └─────────────┘ └─────────────┘│
│ ─────────────────────── │                                                   │
│                         │  ┌─────────────┐ ┌─────────────┐                 │
│  Signed in as           │  │TRIAGE       │ │EMERGENCY    │ ← Pulsing red   │
│  👤 Amaka Nwosu        │  │ALERTS       │ │INTAKE       │                 │
│     Registered Nurse    │  │             │ │             │                 │
│                         │  │      3      │ │      2      │                 │
│                         │  │             │ │             │                 │
│                         │  │High priority│ │Awaiting     │                 │
│                         │  │             │ │triage       │                 │
│                         │  │             │ │             │                 │
│                         │  └─────────────┘ │[Start       │                 │
│                         │                  │ Triage]     │                 │
│                         │                  └─────────────┘                 │
│                         │                                                   │
│                         │  QUICK ACTIONS                                    │
│                         │  ┌───────┐ ┌───────┐ ┌───────┐ ┌───────┐       │
│                         │  │Record │ │Emerg- │ │Patient│ │View   │       │
│                         │  │Vitals │ │ency   │ │ Care  │ │Orders │       │
│                         │  │       │ │Intake │ │       │ │       │       │
│                         │  └───────┘ └───────┘ └───────┘ └───────┘       │
│                         │                                                   │
└─────────────────────────┴───────────────────────────────────────────────────┘
```

### 4️⃣ PROFILE DROPDOWN (Top Right)

```
┌─────────────────────────────────┐
│ 👤 Dr. Adebayo Okonkwo  ▼      │ ← Click to open
└─────────────────────────────────┘
         │
         ▼
    ┌────────────────────────┐
    │  My Account            │
    ├────────────────────────┤
    │  ⚙️  Settings           │
    │  👤 Profile            │
    ├────────────────────────┤
    │  🚪 Sign Out  (red)    │
    └────────────────────────┘
```

## 🎨 COLOR SCHEME REFERENCE

### Stat Cards:

#### Doctor Dashboard:
```
┌────────────────────────┐
│ TODAY'S APPOINTMENTS   │ ← Blue (border-l-blue-500)
│ 🔵 Blue gradient bg    │   from-blue-50 to-blue-100
└────────────────────────┘

┌────────────────────────┐
│ PENDING RESULTS        │ ← Amber (border-l-amber-500)
│ 🟡 Amber gradient bg   │   from-amber-50 to-amber-100
└────────────────────────┘

┌────────────────────────┐
│ FOLLOW-UP REMINDERS    │ ← Purple (border-l-purple-500)
│ 🟣 Purple gradient bg  │   from-purple-50 to-purple-100
└────────────────────────┘

┌────────────────────────┐
│ EMERGENCY QUEUE ⚡     │ ← Red (border-l-red-500)
│ 🔴 Red gradient bg     │   from-red-50 to-red-100
│    PULSING ANIMATION   │   animate-pulse
└────────────────────────┘
```

#### Nurse Dashboard:
```
┌────────────────────────┐
│ PATIENT QUEUE          │ ← Blue
│ 🔵 Blue gradient       │
└────────────────────────┘

┌────────────────────────┐
│ ASSIGNED PROCEDURES    │ ← Emerald (border-l-emerald-500)
│ 🟢 Emerald gradient    │   from-emerald-50 to-emerald-100
└────────────────────────┘

┌────────────────────────┐
│ NEW DOCTOR ORDERS      │ ← Purple
│ 🟣 Purple gradient     │
└────────────────────────┘

┌────────────────────────┐
│ TRIAGE ALERTS          │ ← Amber
│ 🟡 Amber gradient      │
└────────────────────────┘

┌────────────────────────┐
│ EMERGENCY INTAKE ⚡    │ ← Red
│ 🔴 Red gradient        │   PULSING
└────────────────────────┘
```

## 🌙 DARK MODE APPEARANCE

### Light Mode:
- Background: White/Light gray
- Cards: White with colored gradients
- Text: Dark gray/Black
- Borders: Light gray

### Dark Mode:
- Background: Dark gray/Black
- Cards: Dark with muted colored gradients
- Text: Light gray/White
- Borders: Dark gray

### Card Transform (Example - Blue):
```
LIGHT MODE:
border-l-blue-500
bg-gradient-to-br from-blue-50/80 to-blue-100/50

DARK MODE:
border-l-blue-500 (same)
bg-gradient-to-br from-blue-950/30 to-blue-900/20
```

## 📱 MOBILE VIEW

```
┌──────────────────────┐
│ ☰  🏥 Logo  🌙 🔔 👤│ ← Header
├──────────────────────┤
│                      │
│  Welcome back,       │
│  Dr. Adebayo         │
│                      │
│  ┌────────────────┐ │ ← Cards stack
│  │TODAY'S         │ │   vertically
│  │APPOINTMENTS    │ │
│  │      12        │ │
│  └────────────────┘ │
│                      │
│  ┌────────────────┐ │
│  │PENDING         │ │
│  │RESULTS         │ │
│  │       5        │ │
│  └────────────────┘ │
│                      │
│  ┌────────────────┐ │
│  │EMERGENCY       │ │
│  │QUEUE ⚡        │ │
│  │       2        │ │
│  └────────────────┘ │
│                      │
│  QUICK ACTIONS       │
│  ┌──────┐ ┌──────┐ │ ← 2 columns
│  │Start │ │View  │ │   on mobile
│  │Consult│Results││ │
│  └──────┘ └──────┘ │
│  ┌──────┐ ┌──────┐ │
│  │Presc-│ │  My  │ │
│  │ription│Patient││ │
│  └──────┘ └──────┘ │
│                      │
└──────────────────────┘

☰ Tap = Drawer opens with sidebar menu
```

## 🎭 ANIMATIONS & INTERACTIONS

### Hover Effects:
```
Role Cards:
- Border color intensifies
- Shadow grows (hover:shadow-lg)
- Icon scales up slightly (group-hover:scale-110)
- Arrow appears (opacity 0 → 100)

Stat Cards:
- Shadow grows (hover:shadow-lg)
- Subtle lift effect

Buttons:
- Background color change
- Shadow increase
- Smooth transition
```

### Emergency Pulse:
```
Emergency Cards:
- Background pulses (animate-pulse)
- Red color cycles opacity
- Icon badge pulses
```

### Sidebar Active State:
```
Active Menu Item:
- Background: Primary color
- Text: Primary foreground (white)
- Bold text
- No hover effect when active
```

## 🏷️ BADGES & INDICATORS

### Role Badge (Sidebar):
```
[Doctor Portal]     ← Blue outline
[Nurse Portal]      ← Emerald outline
[Pharmacist Portal] ← Purple outline
```

### Notification Badges (Menu):
```
Emergency Queue [2]  ← Red badge, white text
Tasks & Notif. [6]   ← Secondary badge
```

### Stat Card Sub-badges:
```
8 Physical  ← Blue secondary badge
4 Video     ← Blue secondary badge
```

## 🎯 INTERACTIVE ELEMENTS

### Clickable Areas:

1. **Role Selection Cards** → Navigate to role dashboard
2. **Sidebar Menu Items** → Change current section
3. **Profile Dropdown** → Show account menu
4. **Dark Mode Toggle** → Switch theme
5. **Notification Bell** → Show notifications
6. **Search Bar** → Search functionality
7. **Quick Action Buttons** → Navigate to sections
8. **Emergency Buttons** → Direct access to emergency workflows

### Visual Feedback:

- **Hover:** Shadow, scale, color change
- **Active:** Background color, bold text
- **Loading:** Spinner animation
- **Error:** Red border, red text
- **Success:** Green border, checkmark

## 📐 LAYOUT MEASUREMENTS

### Desktop:
- Sidebar width: `w-72` (288px)
- Card padding: `p-6` (24px)
- Grid gap: `gap-4` (16px)
- Icon sizes: `h-6 w-6` (24px) for stat cards

### Mobile:
- Full width cards
- Reduced padding: `p-4` (16px)
- Smaller icons: `h-5 w-5` (20px)
- 2-column quick actions grid

## 🎨 Typography

### Headers:
- Main title: `text-3xl font-semibold`
- Card titles: `text-xs font-semibold`
- Stat numbers: `text-3xl font-extrabold`
- Descriptions: `text-xs opacity-80`

### Navigation:
- Menu items: Default font weight
- Active item: Same (highlighted by background)

### Profile:
- Name: `text-sm font-medium`
- Role: `text-xs text-muted-foreground`

---

## 🎉 Summary

Everything is designed with:
✅ **Vibrant colors** with gradient backgrounds
✅ **Bold typography** for numbers and emphasis
✅ **Smooth animations** for interactions
✅ **Clear visual hierarchy**
✅ **Accessible contrast** in both themes
✅ **Responsive layouts** for all screens
✅ **Professional appearance** suitable for healthcare

**The system is live and ready to use! Just sign in to the EMR portal!** 🚀
