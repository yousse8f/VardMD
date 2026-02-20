# 🚀 Lab Result Flagging - Quick Reference Card

## 📦 Components At-A-Glance

| Component | Import Path | Use Case | Key Props |
|-----------|-------------|----------|-----------|
| **AIResultFlagging** | `./lab-imaging/AIResultFlaggingSystem` | Lab tech result entry | `testName`, `value`, `unit`, `onFlagChange` |
| **CriticalAlertSystem** | `./lab-imaging/CriticalAlertNotificationSystem` | Alert dashboard | `userRole`, `userId`, `userName` |
| **CriticalResultViewer** | `./lab-imaging/CriticalResultViewer` | Doctor result viewing | `results`, `userRole`, `onAcknowledge` |
| **LabFlagConfiguration** | `./settings/LabResultFlagConfiguration` | Admin settings | None |
| **CriticalResultsBell** | `./lab-imaging/CriticalResultsBell` | Header notification | `userId`, `userName`, `onAlertClick` |
| **PerformUpload** | `./lab-imaging/PerformUpload` | Lab workflow | `order`, `onBack`, `onComplete` |

---

## 🚦 Flag Types

| Flag | Color | Icon | Meaning | Action |
|------|-------|------|---------|--------|
| **Normal** | 🟢 Green | ✅ | Within range | None |
| **Abnormal** | 🟡 Yellow | ⚠️ | Out of range | Notify physician |
| **Critical** | 🔴 Red | 🚨 | Life-threatening | **IMMEDIATE ALERT** |
| **Pending Review** | ⚪ Gray | 🕓 | Under review | Manual review |
| **Error** | 🔴 Dark Red | ❌ | Invalid result | Re-run test |

---

## 💻 Quick Integration Examples

### 1. Add Notification Bell to Header

```typescript
import { CriticalResultsBell } from './components/lab-imaging/CriticalResultsBell';

// In your header component
<CriticalResultsBell 
  userId={user.id}
  userName={user.name}
  onAlertClick={(alertId) => {
    // Navigate to full critical results page
    router.push(`/critical-results/${alertId}`);
  }}
/>
```

---

### 2. Lab Tech Result Entry

```typescript
import { PerformUpload } from './components/lab-imaging/PerformUpload';

// In lab orders queue
const handleOrderSelect = (order) => {
  setView('perform-upload');
  setSelectedOrder(order);
};

<PerformUpload 
  order={selectedOrder}
  onBack={() => setView('queue')}
  onComplete={() => {
    toast.success("Results submitted");
    refreshQueue();
  }}
/>
```

---

### 3. Doctor Dashboard Critical Results

```typescript
import { CriticalResultViewer } from './components/lab-imaging/CriticalResultViewer';

// In doctor dashboard
<CriticalResultViewer 
  results={patientLabResults}
  userRole="doctor"
  onAcknowledge={(resultId, note) => {
    acknowledgeResult(resultId, note);
  }}
/>
```

---

### 4. Admin Configuration

```typescript
import { LabResultFlagConfiguration } from './components/settings/LabResultFlagConfiguration';

// In settings portal
<Tabs>
  <TabsContent value="lab-flags">
    <LabResultFlagConfiguration />
  </TabsContent>
</Tabs>
```

---

## 🧬 Nigerian Test Ranges (Top 10)

| Test | Unit | Normal Range | Critical Low | Critical High |
|------|------|--------------|--------------|---------------|
| **Potassium** | mmol/L | 3.5 - 5.1 | < 2.5 | > 6.0 |
| **Glucose** | mg/dL | 70 - 140 | < 50 | > 400 |
| **Hemoglobin** | g/dL | 12.0 - 16.0 | < 7.0 | > 20.0 |
| **WBC** | ×10³/μL | 4.5 - 11.0 | < 2.0 | > 30.0 |
| **Troponin** | ng/mL | 0 - 0.04 | - | > 0.4 |
| **Creatinine** | mg/dL | 0.6 - 1.2 | - | > 5.0 |
| **Sodium** | mmol/L | 135 - 145 | < 120 | > 160 |
| **Platelets** | ×10³/μL | 150 - 400 | < 50 | > 1000 |
| **Bilirubin** | mg/dL | 0.2 - 1.2 | - | > 15.0 |
| **PT/INR** | INR | 0.8 - 1.2 | - | > 5.0 |

---

## 🔔 Alert Channels

| Channel | Icon | Use For | Delivery Time |
|---------|------|---------|---------------|
| **Dashboard** | 🔔 | Real-time visual | Instant |
| **Audio** | 🔊 | Lab tech/Doctor workstation | Instant |
| **Email** | 📧 | Non-urgent critical | < 1 min |
| **SMS** | 📱 | Urgent critical | < 30 sec |
| **Push** | 📲 | Mobile app users | < 10 sec |

---

## ⏱️ Status Lifecycle

```
PENDING → VIEWED → ACKNOWLEDGED
   ↓         ↓           ↓
   🔴        🟡          🟢
   Alert     Review      Complete
```

**Timing Requirements**:
- **Pending → Viewed**: As soon as doctor opens alert
- **Viewed → Acknowledged**: Within 30 minutes (Nigerian compliance)
- **Overdue**: If not acknowledged > 30 minutes → Escalate to senior staff

---

## 🎨 Color System

### Light Mode
- Normal: `bg-green-100 text-green-800`
- Abnormal: `bg-yellow-100 text-yellow-800`
- Critical: `bg-red-100 text-red-800 animate-pulse`

### Dark Mode
- Normal: `dark:bg-green-900 dark:text-green-200`
- Abnormal: `dark:bg-yellow-900 dark:text-yellow-200`
- Critical: `dark:bg-red-900 dark:text-red-200 animate-pulse`

---

## 🔧 AI Configuration Quick Settings

### Sensitivity Levels

| Level | Description | When to Use |
|-------|-------------|-------------|
| **Strict** | More flags, fewer misses | High-risk wards (ICU, Emergency) |
| **Moderate** | Balanced (Recommended) | General wards, Outpatient |
| **Lenient** | Fewer false positives | Routine screening |

### Confidence Threshold

- **70-80%**: Allow AI suggestions with medium confidence
- **85-90%**: Recommended range for most use cases
- **95-100%**: Only very confident AI suggestions (may miss some critical results)

---

## 📝 Acknowledgment Note Templates

### Critical Hyperkalemia (K+ > 6.0)

```
Patient given: [X]
☐ IV Calcium gluconate 10ml (10%)
☐ IV Insulin + Glucose
☐ Oral/Rectal Kayexalate

Current status: [Stable/Unstable]
ECG findings: [Normal/Peaked T-waves/etc.]
Next steps: Repeat K+ in 2 hours, Monitor ECG
```

### Critical Hypoglycemia (Glucose < 50)

```
Patient given:
☐ Oral glucose 15-20g
☐ IV Dextrose 50% (50ml)

Current status: [Alert/Drowsy/Unconscious]
Blood glucose rechecked at: [Time] → [Value]
Next steps: Monitor q15min, IV D5W if indicated
```

### Critical Troponin (> 0.4)

```
Clinical presentation: [Chest pain/SOB/Asymptomatic]
ECG findings: [ST elevation/Depression/Normal]

Immediate actions taken:
☐ Cardiology consult called
☐ Started on: Aspirin, Clopidogrel, LMWH
☐ Transferred to CCU/HDU

Next steps: Serial troponin, Echo, Angiography
```

---

## 🛠️ Troubleshooting

| Issue | Solution |
|-------|----------|
| **AI not suggesting flags** | Check if test is in reference database, verify AI is enabled in settings |
| **Bell not showing alerts** | Verify userId matches, check if alerts are filtered correctly |
| **Cannot acknowledge** | Ensure clinical note is entered (required field) |
| **Overdue alerts not escalating** | Check notification rules are active in admin settings |
| **Sound not playing** | Check browser permissions, verify sound toggle is ON |
| **Dark mode colors off** | Ensure all components use `dark:` prefix classes |

---

## 📊 Key Metrics Dashboard

### Monitor These Daily

- **Critical Alerts Generated**: Target < 5% of total tests
- **Average Acknowledgment Time**: Target < 15 minutes
- **Overdue Alerts**: Target 0
- **AI Accuracy**: Monitor vs. human overrides
- **False Positives**: Track and adjust thresholds

---

## 🚀 Performance Checklist

**Before Go-Live**:

- [ ] Test all 30+ Nigerian ranges
- [ ] Verify AI confidence scores
- [ ] Test alert delivery (Email, SMS, Push)
- [ ] Confirm audit logging works
- [ ] Test acknowledgment workflow
- [ ] Verify overdue escalation
- [ ] Check dark mode on all components
- [ ] Mobile responsive testing
- [ ] Accessibility testing (WCAG 2.1 AA)
- [ ] Load testing (100+ concurrent users)

---

## 📖 Documentation Links

- **Full Documentation**: `/LAB_RESULT_FLAGGING_COMPLETE.md`
- **Quick Start Guide**: `/CRITICAL_RESULTS_QUICK_START.md`
- **Implementation Status**: `/IMPLEMENTATION_STATUS_LAB_FLAGGING.md`
- **This Cheat Sheet**: `/LAB_FLAGGING_CHEAT_SHEET.md`

---

## 💡 Pro Tips

1. **Start with Moderate sensitivity** - Adjust based on your facility's needs
2. **Train staff on AI confidence scores** - Help them understand when to override
3. **Set up email/SMS early** - Don't rely on dashboard alerts alone
4. **Monitor false positives** - Adjust thresholds monthly
5. **Use acknowledgment templates** - Saves time, ensures consistency
6. **Regular audit reviews** - Monthly compliance check
7. **Keep test database updated** - Add new tests as needed
8. **Test overdue escalation** - Make sure it works before production

---

## 🆘 Emergency Contacts

- **Technical Support**: tech@vardmd.com.ng
- **Clinical Support**: clinical@vardmd.com.ng
- **Emergency Hotline**: +234 (0)1 234 5678
- **24/7 Helpdesk**: support@vardmd.com.ng

---

**Version**: 1.0.0  
**Last Updated**: October 23, 2025  
**Print this page for quick reference! 📄**
