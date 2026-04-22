# Testing Doctor Dashboard - Quick Checklist

## Steps to Access Doctor Dashboard:

1. **Open the application** in your browser
2. **Navigate to** EMR/Hospital Ops Portal (click on it from homepage)
3. **Sign in** with any credentials (or click "Sign In" if already on auth page)
4. **Select "Doctor" role** from the role selection screen
5. **You should see** the Doctor Dashboard with:
   - Welcome message
   - Stats cards (Appointments, Pending Results, Emergency Queue)
   - Sidebar menu with all sections

## Sections to Test:

### ✅ Working Sections:
1. **Dashboard** - Shows stats and overview
2. **My Patients** - Lists assigned patients
3. **Emergency Queue** - NEW! Shows emergency patients with:
   - Real patient images
   - Triage levels (Critical, Urgent, etc.)
   - "Start Consult", "View Details", "Call" buttons
   - Patient details modal
   - Call flow interface
4. **Orders & Results** - Shows lab and imaging orders
5. **Prescriptions** - Shows prescription management
6. **Telemedicine** - Shows virtual consultations
7. **Tasks & Notifications** - NEW! Shows tasks with:
   - "New Task" button opens modal
   - Task management
8. **Settings** - EMR settings

## Features to Test in Emergency Queue:

1. Click **"View Details"** on any patient
   - Should open a modal with complete patient info
   - Tabs: Vitals, Contact, Medical History, Medications
   
2. Click **"Call"** on any patient
   - Should open full-screen call interface
   - Shows patient photo, name, phone
   - Controls: Mute, Speaker, End Call
   - Duration counter when "connected"

3. Click **"Start Consult"** on any patient
   - Should trigger consultation workflow

## Features to Test in Tasks:

1. Click **"New Task"** button
   - Should open task creation modal
   - Fill in: Title, Type, Priority, Due Date
   - Click "Create Task" - should add to list

## Common Issues:

### If you don't see the new features:

1. **Check browser console** (F12) for errors
2. **Hard refresh** the page (Ctrl+Shift+R or Cmd+Shift+R)
3. **Clear cache** and reload
4. **Check you're in the EMR portal** (not Patient, Provider, etc.)
5. **Verify you selected "Doctor" role** after signing in

### Expected Behavior:

- **Real Images**: All patient photos should be real people (not cartoon avatars)
- **Modals**: Should open smoothly with backdrop
- **Call Interface**: Should cover entire screen when active
- **Task Modal**: Should have calendar picker for due date
- **Patient Details**: Should show vitals in cards with icons

## Debug Console Messages:

When selecting Doctor role, you should see:
```
✅ User has EMR role
🔍 Detected EMR roles: doctor
📊 Rendering dashboard for role: doctor
```

## File Locations:

New components created:
- `/components/emr/doctor-sections/DoctorEmergencyQueue.tsx`
- `/components/emr/doctor-sections/DoctorTasksNotifications.tsx`  
- `/components/emr/CallFlowInterface.tsx`
- `/components/emr/UnifiedChatInterface.tsx`
- `/components/emr/modals/PatientDetailsModal.tsx`
- `/components/emr/modals/NewTaskModal.tsx`
- `/components/emr/modals/RecordingViewerModal.tsx`
- `/components/emr/modals/ConsultationNotesModal.tsx`
- `/utils/patientImages.ts`

## What Should Be Visible:

### Emergency Queue Section:
- 5 mock patients with different triage levels
- Color-coded cards (red for critical, orange for urgent, etc.)
- Real patient photos (from Unsplash)
- Vitals displayed (BP, HR, Temp, SpO2)
- 3 action buttons per patient

### Tasks Section:
- "New Task" button in top right
- List of existing tasks with checkboxes
- Tabs for Tasks and Notifications
- Filter dropdown
- Search bar

If none of this is visible, there's likely a JavaScript error preventing the components from loading. Check the browser console!
