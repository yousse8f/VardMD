# Quick Reference - Doctor Dashboard Features

## 🚀 Access in 3 Steps:
1. Open app → **EMR Portal**
2. Sign in → Select **"Doctor"**
3. Click sidebar → **"Emergency Queue"** or **"Tasks"**

---

## 🆕 New Features You Can Use RIGHT NOW:

### Emergency Queue Section:

| Feature | Button | What Happens |
|---------|--------|--------------|
| **View Patient Details** | "View Details" | Modal with vitals, history, medications |
| **Make Voice Call** | "Call" | Full-screen call interface with controls |
| **Start Consultation** | "Start Consult" | Triggers consultation workflow |
| **Search Patients** | Search bar | Real-time filtering |
| **Filter by Urgency** | Dropdown | Show only Critical, Urgent, etc. |

**Visual Improvements:**
- ✅ Real patient photos (not avatars)
- ✅ Color-coded borders (red=critical, orange=urgent)
- ✅ Vitals at a glance
- ✅ Pulse animation on critical cases

---

### Tasks & Notifications Section:

| Feature | Action | What Happens |
|---------|--------|--------------|
| **Create New Task** | Click "New Task" | Modal opens with form |
| **Complete Task** | Check checkbox | Task marked as done |
| **Delete Task** | Click X button | Task removed |
| **Filter Tasks** | Use dropdown | Show Pending/Completed/Overdue |
| **View Notifications** | Switch to Notifications tab | See all alerts |
| **Mark All Read** | Click button | Clear unread badges |

**Task Types Available:**
- Follow-up
- Review
- Prescription
- Lab Review
- Consultation
- Administrative

**Priority Levels:**
- 🔴 High
- 🟠 Medium
- 🔵 Low

---

## 🎨 What You'll See:

### Emergency Queue View:
```
┌─────────────────────────────────────────┐
│ 🔍 Search... │ Filter: All Patients ▾  │
├─────────────────────────────────────────┤
│ ┌──┬─────────────────────────────────┐  │
│ │📷│ Chukwuemeka Okonkwo  45y Male  │  │
│ │  │ PT-2024-001          CRITICAL  │  │
│ │  │ Severe chest pain              │  │
│ │  │ BP: 180/110  HR: 118  T: 37.2°│  │
│ │  │ [Start] [Details] [Call]      │  │
│ └──┴─────────────────────────────────┘  │
└─────────────────────────────────────────┘
```

### Patient Details Modal:
```
┌────────────────────────────────────┐
│  Patient Details            [X]    │
├────────────────────────────────────┤
│  📷 Name, Age, Gender              │
│  Chief Complaint                   │
├────────────────────────────────────┤
│  [Vitals][Contact][History][Meds] │
│  ┌───────┬───────┬───────┬───────┐│
│  │  BP   │  HR   │ Temp  │ SpO2  ││
│  │180/110│  118  │ 37.2  │  89   ││
│  └───────┴───────┴───────┴───────┘│
│                                    │
│  [Start Consultation]              │
└────────────────────────────────────┘
```

### Call Interface:
```
┌────────────────────────────────────┐
│                                    │
│            📷                      │
│     Patient Photo                 │
│                                    │
│     Chukwuemeka Okonkwo          │
│     PT-2024-001                   │
│     +234 803 456 7890             │
│                                    │
│     ⏱️ 02:34                       │
│                                    │
│     [🎤] [🔊] [💬] [☎️]            │
│    Mute Speaker Chat EndCall      │
│                                    │
└────────────────────────────────────┘
```

### New Task Modal:
```
┌────────────────────────────────────┐
│  Create New Task            [X]    │
├────────────────────────────────────┤
│  Task Title *                      │
│  ┌───────────────────────────────┐│
│  │ Review lab results for...     ││
│  └───────────────────────────────┘│
│                                    │
│  Description                       │
│  ┌───────────────────────────────┐│
│  │ (textarea)                    ││
│  └───────────────────────────────┘│
│                                    │
│  Type *         Priority *         │
│  [Lab Review ▾] [High ▾]          │
│                                    │
│  Due Date *     Assign To          │
│  [📅 Pick date] [Select... ▾]     │
│                                    │
│         [Cancel] [Create Task]     │
└────────────────────────────────────┘
```

---

## 💡 Pro Tips:

1. **Use Search**: Type patient name or ID to quickly find them
2. **Filter Critical**: Dropdown → "Critical" to see urgent cases only  
3. **Quick Call**: Click Call button for instant patient contact
4. **Task Priority**: Always set high priority for critical items
5. **Check Vitals**: View Details shows complete patient status
6. **Dark Mode**: Toggle works across all new features

---

## 🎯 Keyboard Shortcuts (Modal Forms):

- **Enter**: Submit form (in inputs)
- **Escape**: Close modal
- **Tab**: Navigate between fields

---

## 📱 Mobile Support:

All features work on mobile:
- Cards stack vertically
- Buttons adapt to touch
- Modals scroll smoothly
- Call interface full-screen

---

## ✅ Verification Checklist:

Before reporting issues, verify:
- [ ] I'm in the **EMR Portal** (not Patient/Provider)
- [ ] I selected **"Doctor" role**
- [ ] I clicked the **correct sidebar menu item**
- [ ] I tried **hard refresh** (Ctrl+Shift+R)
- [ ] I checked **browser console** for errors (F12)

---

## 🆘 Quick Troubleshooting:

| Problem | Solution |
|---------|----------|
| Don't see Emergency Queue | Click "Emergency Queue" in left sidebar |
| No patient photos | Check internet connection (uses Unsplash) |
| Modal won't open | Check console (F12) for errors |
| Task button doesn't work | Hard refresh page (Ctrl+Shift+R) |
| Everything is blank | Verify you're in EMR Portal as Doctor |

---

## 📞 What Each Feature Does:

### View Details Button:
- Opens modal
- Shows 4 tabs of info
- Displays vitals as cards
- Lists medications
- Shows allergies
- Can start consultation from there

### Call Button:
- Opens full-screen interface
- Shows "Connecting..." then "Ringing..."
- Connects after 3 seconds
- Tracks call duration
- Mute/unmute microphone
- Speaker on/off
- End call anytime

### New Task Button:
- Opens creation form
- All required fields marked with *
- Date picker for due date
- Creates task immediately
- Shows in task list
- Toast confirmation

---

## 🎉 Ready to Use!

Everything is built and working. Just:
1. Navigate to the section
2. Click the buttons
3. Experience the features!

No setup required. No configuration needed. Just click and use!
