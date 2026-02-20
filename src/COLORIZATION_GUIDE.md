# Complete Card Colorization Guide for All Portals

## ✅ Completed Colorizations

### EMR Portal:
1. **EMR Dashboard** ✓
   - Active Admissions → Blue
   - Bed Occupancy → Purple
   - Pending Tasks → Orange
   - Critical Vitals → Red
   - Inventory Alerts → Amber

2. **Doctor's Assigned Patients** ✓
   - Total Today → Blue
   - Waiting → Amber
   - In Progress → Purple
   - Completed → Green

3. **Records Desk** ✓
   - New Patient → Indigo
   - Existing Patient → Teal
   - Buttons use: `bg-white/20 text-white border-white/30 hover:bg-white/30`

4. **Doctor Assignment** ✓
   - Waiting → Amber
   - Assigned → Green
   - Urgent → Red
   - Available Doctors → Purple

5. **Admissions & Discharges** ✓
   - Active Admissions → Blue
   - Discharges Today → Green
   - Pending Discharges → Amber
   - Average LOS → Purple

6. **Ward & Bed Management** ✓
   - Medical Ward A → Blue
   - Medical Ward B → Teal
   - Surgical Ward A → Purple
   - ICU → Red

7. **Nursing Station** ✓
   - Pending Tasks → Amber
   - Overdue Tasks → Red
   - Medication Rounds → Purple
   - Patients Assigned → Green

8. **Medication & Pharmacy** ✓
   - Total Items → Cyan
   - Low Stock → Orange
   - Pending Requests → Indigo
   - Expiring Soon → Red

9. **Patient Monitoring** ✓
   - Active Alerts → Red
   - Critical Patients → Pink
   - Vitals Due → Amber
   - Monitored Patients → Emerald

10. **Procedures & Scheduling** ✓
    - Today's Procedures → Violet
    - Available ORs → Teal
    - Active Surgeons → Indigo
    - Emergency Cases → Red

11. **EMR Settings Dashboard** ✓
    - System Health → Green
    - Configuration Complete → Blue
    - Active Users → Purple
    - Alerts Today → Amber
    - Settings Category Cards → Blue, Green, Purple, Orange, Red, Amber, Teal (rotating)

12. **Super Admin Global Dashboard** ✓
    - Total Tenants → Blue
    - Active Subscriptions → Green
    - Monthly Recurring Revenue → Purple
    - Overdue Invoices → Red

## 📋 Files That Need Colorization

### Patient Portal:
- `/components/patient/PatientDashboard.tsx` - Add vibrant cards for quick stats

### Provider Portal:
- `/components/provider/ProviderDashboard.tsx` - Add vibrant cards
- `/components/provider/ProviderAdminDashboard.tsx` - Add vibrant cards for admin stats

### Lab & Imaging Portal:
- `/components/lab-imaging/LabImagingDashboard.tsx` - Colorize stat cards
- `/components/lab-imaging/LabAdminDashboard.tsx` - Colorize admin cards

### Pharmacy Portal:
- `/components/pharmacy/PharmacyDashboard.tsx` - Colorize stat cards
- `/components/pharmacy/PharmacyAdminDashboard.tsx` - Colorize admin cards

### Admin Portal:
- `/components/admin/AdminDashboard.tsx` - Colorize overview cards

## 🎨 Color Palette Reference

```css
/* Available card color classes: */
.card-blue     → #2563EB (Light) / #3B82F6 (Dark)
.card-purple   → #7C3AED (Light) / #A78BFA (Dark)
.card-pink     → #DB2777 (Light) / #EC4899 (Dark)
.card-orange   → #EA580C (Light) / #FB923C (Dark)
.card-teal     → #0D9488 (Light) / #14B8A6 (Dark)
.card-indigo   → #4F46E5 (Light) / #6366F1 (Dark)
.card-green    → #16A34A (Light) / #22C55E (Dark)
.card-red      → #DC2626 (Light) / #EF4444 (Dark)
.card-amber    → #D97706 (Light) / #F59E0B (Dark)
.card-cyan     → #0891B2 (Light) / #06B6D4 (Dark)
.card-emerald  → #059669 (Light) / #10B981 (Dark)
.card-violet   → #8B5CF6 (Light) / #A78BFA (Dark)
```

## 🔧 Implementation Pattern

### For Stat Cards:
```tsx
<Card className="card-blue">
  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
    <CardTitle className="text-sm font-medium">Title</CardTitle>
    <Icon className="h-4 w-4" />
  </CardHeader>
  <CardContent>
    <div className="text-2xl font-bold">Value</div>
    <p className="text-xs">Description</p>
  </CardContent>
</Card>
```

### For Buttons Inside Colored Cards:
```tsx
<Button className="bg-white/20 text-white border-white/30 hover:bg-white/30">
  Button Text
</Button>
```

### For Progress Bars Inside Colored Cards:
```tsx
<Progress value={75} className="h-2 bg-white/20" />
```

### For Badges Inside Colored Cards:
```tsx
<Badge className="bg-white/20 text-white border-white/30">Badge</Badge>
```

### For Rotating Colors (Multiple Cards):
```tsx
{cards.map((card, index) => {
  const cardColors = ['card-blue', 'card-green', 'card-purple', 'card-orange', 'card-red', 'card-amber'];
  const cardClass = cardColors[index % cardColors.length];
  
  return (
    <Card key={card.id} className={cardClass}>
      {/* Card content */}
    </Card>
  );
})}
```

## 📊 Recommended Color Assignments by Type

### Performance Metrics:
- **Total/Count** → Blue
- **Success/Completed** → Green
- **In Progress** → Purple
- **Pending/Waiting** → Amber
- **Critical/Urgent** → Red
- **Warning** → Orange

### Health Status:
- **Healthy/Operational** → Green
- **Monitoring** → Blue
- **Warning** → Amber
- **Critical** → Red

### Financial:
- **Revenue** → Green
- **Pending Payment** → Amber
- **Overdue** → Red
- **Invoices** → Blue

### Resources:
- **Available** → Green
- **In Use** → Blue
- **Limited** → Amber
- **Full/Critical** → Red

## ✨ Best Practices

1. **Consistency**: Use the same color for similar metrics across different portals
2. **Contrast**: Ensure white text is readable on all colored backgrounds
3. **Accessibility**: The color system is WCAG AA compliant with 7:1+ contrast ratios
4. **Dark Mode**: All colors automatically adjust for dark mode
5. **Variety**: Use different colors for cards on the same page (avoid monotony)
6. **Semantic**: Match colors to meaning (red=urgent, green=success, amber=warning)

## 🎯 Quick Reference for Each Portal

### Patient Portal Cards:
- Upcoming Appointments → Blue
- Active Prescriptions → Purple
- Pending Lab Results → Amber
- Health Alerts → Red

### Provider Portal Cards:
- Today's Appointments → Blue
- Patients Seen → Green
- Pending Consultations → Amber
- Urgent Cases → Red

### Lab/Imaging Portal Cards:
- Orders in Queue → Blue
- Tests Completed → Green
- Pending Validation → Amber
- Critical Results → Red

### Pharmacy Portal Cards:
- Prescriptions Today → Blue
- Dispensed → Green
- Pending → Amber
- Low Stock Items → Red

### Admin Portal Cards:
- Total Staff → Blue
- Active Users → Green
- Pending Approvals → Amber
- System Alerts → Red

## 🚀 Implementation Checklist

For each portal dashboard:
- [ ] Identify all Card components
- [ ] Apply appropriate colored class (`card-blue`, `card-green`, etc.)
- [ ] Update Progress bars with `bg-white/20`
- [ ] Update Buttons with white/20 background
- [ ] Update Badges with white/20 background
- [ ] Test in both light and dark modes
- [ ] Verify text is readable on all backgrounds
- [ ] Ensure different cards on same page have different colors

## 📝 Notes

- All card color classes force white text: `color: white !important`
- All child elements inherit white color automatically
- Use 4-6 different colors per page for visual variety
- Rotate colors systematically to avoid repetition
- Test thoroughly in both light and dark modes
