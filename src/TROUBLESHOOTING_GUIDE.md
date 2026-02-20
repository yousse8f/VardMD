# Doctor Dashboard Troubleshooting Guide

## Quick Fix Steps

### Step 1: Access the Doctor Dashboard

1. Open your browser to the app
2. Click on **"EMR/Hospital Ops Portal"**
3. **Sign in** (use any credentials or test account)
4. On the role selection screen, click **"Doctor"**
5. You should now see the Doctor Dashboard

### Step 2: Navigate to Sections

The sections are accessed via the sidebar menu:

- **Dashboard** (default view - shows stats)
- **My Patients** 
- **Emergency Queue** ⭐ NEW
- **Orders & Results**
- **Prescriptions**
- **Telemedicine**
- **Tasks & Notifications** ⭐ NEW
- **Settings**

### Step 3: Test New Features

**In Emergency Queue:**
1. You should see 5 patients with real photos
2. Click "View Details" - opens patient modal
3. Click "Call" - opens call interface
4. Click "Start Consult" - triggers consultation

**In Tasks & Notifications:**
1. Click "New Task" button (top right)
2. Modal opens with form
3. Fill and submit - task appears in list

---

## If Nothing Shows Up

### Check 1: Browser Console
Press **F12** (or **Cmd+Option+I** on Mac) and check for red errors.

Common errors to look for:
- Import errors
- "Cannot find module"
- TypeScript errors
- Missing dependencies

### Check 2: Hard Refresh
- Windows: **Ctrl + Shift + R**
- Mac: **Cmd + Shift + R**

This clears the cache and reloads everything fresh.

### Check 3: Verify You're in the Right Portal

Make sure you:
1. Selected **EMR/Hospital Ops Portal** (not Patient, Provider, etc.)
2. Selected **Doctor role** (not Nurse, Pharmacist, etc.)

The URL should be something like: `http://localhost:XXXX` with no specific portal path, and you should see the role selection screen first.

### Check 4: Look for JavaScript Errors

If you see a white screen or blank sections, there's likely a JavaScript error. Common causes:

1. **Missing import** - Check console for "Cannot find module"
2. **Syntax error** - Check console for line numbers
3. **Type error** - Check console for "undefined" or "null"

---

## Specific Component Issues

### Emergency Queue Not Showing

**File:** `/components/emr/doctor-sections/DoctorEmergencyQueue.tsx`

Possible issues:
- Import error for `getPatientImage` from utils
- Import error for `PatientDetailsModal`
- Import error for `CallFlowInterface`

**Fix:** Check these imports are correct:
```typescript
import { getPatientImage } from "../../../utils/patientImages";
import { PatientDetailsModal } from "../modals/PatientDetailsModal";
import { CallFlowInterface } from "../CallFlowInterface";
```

### Tasks Modal Not Opening

**File:** `/components/emr/doctor-sections/DoctorTasksNotifications.tsx`

Possible issues:
- Import error for `NewTaskModal`
- State not updating when button clicked

**Fix:** Check import:
```typescript
import { NewTaskModal } from "../modals/NewTaskModal";
```

### Patient Images Not Loading

**File:** `/utils/patientImages.ts`

This file provides real images from Unsplash. If images don't load:
- Check internet connection (Unsplash requires internet)
- Check browser console for CORS errors
- Verify the file exists at `/utils/patientImages.ts`

---

## Common Error Messages and Fixes

### Error: "Cannot find module '../../../utils/patientImages'"

**Problem:** The patientImages.ts file is missing or path is wrong

**Fix:** Verify file exists at `/utils/patientImages.ts`

### Error: "format is not defined"

**Problem:** date-fns import issue in NewTaskModal

**Fix:** This should already be fixed. The modal uses native JavaScript date formatting now.

### Error: "useNavigate is not a function"

**Problem:** React Router import in DoctorEmergencyQueue

**Fix:** This should already be removed. Check that line 2 doesn't have `import { useNavigate }`

---

## Verification Checklist

✅ **Files exist:**
- [ ] `/components/emr/doctor-sections/DoctorEmergencyQueue.tsx`
- [ ] `/components/emr/doctor-sections/DoctorTasksNotifications.tsx`
- [ ] `/components/emr/CallFlowInterface.tsx`
- [ ] `/components/emr/UnifiedChatInterface.tsx`
- [ ] `/components/emr/modals/PatientDetailsModal.tsx`
- [ ] `/components/emr/modals/NewTaskModal.tsx`
- [ ] `/components/emr/modals/RecordingViewerModal.tsx`
- [ ] `/components/emr/modals/ConsultationNotesModal.tsx`
- [ ] `/utils/patientImages.ts`

✅ **Imports in EMRDoctorDashboard:**
- [ ] Line 44: `import { DoctorEmergencyQueue } ...`
- [ ] Line 45: `import { DoctorOrdersResults } ...`
- [ ] Line 46: `import { DoctorPrescriptions } ...`
- [ ] Line 47: `import { DoctorTelemedicine } ...`
- [ ] Line 48: `import { DoctorTasksNotifications } ...`

✅ **Sections rendered:**
- [ ] Line 90: `return <DoctorEmergencyQueue />;`
- [ ] Line 92: `return <DoctorOrdersResults />;`
- [ ] Line 94: `return <DoctorPrescriptions />;`
- [ ] Line 96: `return <DoctorTelemedicine />;`
- [ ] Line 98: `return <DoctorTasksNotifications />;`

---

## Still Not Working?

If you've tried all the above and nothing works:

1. **Check the browser console** and copy the exact error message
2. **Take a screenshot** of what you see (blank screen, error, etc.)
3. **Tell me:**
   - What step you're on (role selection, dashboard, specific section)
   - What you clicked
   - What you expected vs what happened
   - Any error messages from console

---

## Expected Visual Results

### Dashboard View (Default)
- Welcome message with doctor name
- 3 colorful stat cards
- Sidebar with 8 menu items

### Emergency Queue View
- Search bar and filter dropdown
- 5 patient cards with:
  - Real photo (not cartoon)
  - Colored left border (red=critical, orange=urgent)
  - Patient name, age, gender
  - Chief complaint in colored box
  - Vitals grid (BP, HR, Temp, SpO2)
  - 3 buttons: Start Consult, View Details, Call

### Tasks View
- "New Task" button (top right)
- Search bar
- Filter dropdown
- Tabs: Tasks | Notifications
- List of tasks with checkboxes

---

## Developer Notes

All components use:
- ✅ Tailwind CSS for styling
- ✅ Shadcn/ui components
- ✅ Lucide React icons
- ✅ Dark mode support
- ✅ Responsive design
- ✅ TypeScript types
- ✅ Toast notifications (sonner)

No external dependencies required beyond what's already in the project.
