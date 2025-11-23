# Low-Fidelity Wireframes - HR System

## Overview
This document contains low-fidelity wireframes for all major views in the HR care assistant scheduling system.

---

## 1. Home Dashboard

```
┌──────────────────────────────────────────────────────────────────┐
│ [Logo]  HR System                    [User Menu] [Notifications] │
├──────────────────────────────────────────────────────────────────┤
│ [Nav: Home | Brukare | Assistenter | Schedule | Budget | ...]   │
├──────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐ │
│  │                 │  │                 │  │                 │ │
│  │  [Metric Card]  │  │  [Metric Card]  │  │  [Metric Card]  │ │
│  │                 │  │                 │  │                 │ │
│  └─────────────────┘  └─────────────────┘  └─────────────────┘ │
│                                                                   │
│  ┌──────────────────────────────┐  ┌───────────────────────────┐│
│  │                              │  │                           ││
│  │                              │  │  [Alerts/Notifications]   ││
│  │     [Chart/Graph Area]       │  │                           ││
│  │                              │  │  - Alert item             ││
│  │                              │  │  - Alert item             ││
│  └──────────────────────────────┘  │  - Alert item             ││
│                                     └───────────────────────────┘│
│  ┌─────────────────────────────────────────────────────────────┐│
│  │                                                             ││
│  │  [Recent Activity / Quick Actions Table]                   ││
│  │                                                             ││
│  └─────────────────────────────────────────────────────────────┘│
│                                                                   │
└──────────────────────────────────────────────────────────────────┘
```

---

## 2. Brukare (Service Users) List Page

```
┌──────────────────────────────────────────────────────────────────┐
│ [Logo]  HR System                    [User Menu] [Notifications] │
├──────────────────────────────────────────────────────────────────┤
│ [Nav: Home | Brukare | Assistenter | Schedule | Budget | ...]   │
├──────────────────────────────────────────────────────────────────┤
│                                                                   │
│  Brukare                                          [+ Add Button] │
│  ──────────────────────────────────────────────────────────────  │
│                                                                   │
│  [Search Box]                [Filter: Status ▾] [Filter: Type ▾]│
│                                                                   │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │ [Avatar] Name           | Status    | Type      | [Actions] ││
│  ├─────────────────────────────────────────────────────────────┤│
│  │ [Avatar] Name           | Status    | Type      | [Actions] ││
│  ├─────────────────────────────────────────────────────────────┤│
│  │ [Avatar] Name           | Status    | Type      | [Actions] ││
│  ├─────────────────────────────────────────────────────────────┤│
│  │ [Avatar] Name           | Status    | Type      | [Actions] ││
│  ├─────────────────────────────────────────────────────────────┤│
│  │ [Avatar] Name           | Status    | Type      | [Actions] ││
│  └─────────────────────────────────────────────────────────────┘│
│                                                                   │
│  [Pagination Controls]                                           │
│                                                                   │
└──────────────────────────────────────────────────────────────────┘
```

---

## 3. Brukare Detail Page

```
┌──────────────────────────────────────────────────────────────────┐
│ [Logo]  HR System                    [User Menu] [Notifications] │
├──────────────────────────────────────────────────────────────────┤
│ [Nav: Home | Brukare | Assistenter | Schedule | Budget | ...]   │
├──────────────────────────────────────────────────────────────────┤
│                                                                   │
│  [< Back]    Brukare Name                          [Edit] [•••]  │
│  ──────────────────────────────────────────────────────────────  │
│                                                                   │
│  [Tab: Overview] [Tab: Beslut] [Tab: Schedule] [Tab: Documents]  │
│                                                                   │
│  ┌────────────────────────────┐  ┌──────────────────────────────┐│
│  │                            │  │                              ││
│  │  Personal Information      │  │  Current Beslut              ││
│  │  - Field: Value            │  │  - Decision #                ││
│  │  - Field: Value            │  │  - Hours/week                ││
│  │  - Field: Value            │  │  - Valid until               ││
│  │                            │  │  - Status                    ││
│  └────────────────────────────┘  └──────────────────────────────┘│
│                                                                   │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │                                                             ││
│  │  Contact Information                                        ││
│  │  - Field: Value                                             ││
│  │  - Field: Value                                             ││
│  │                                                             ││
│  └─────────────────────────────────────────────────────────────┘│
│                                                                   │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │                                                             ││
│  │  Genomförandeplan (Implementation Plan)                     ││
│  │  - Required competencies                                    ││
│  │  - Special needs                                            ││
│  │                                                             ││
│  └─────────────────────────────────────────────────────────────┘│
│                                                                   │
└──────────────────────────────────────────────────────────────────┘
```

---

## 4. Assistenter (Assistants) List Page

```
┌──────────────────────────────────────────────────────────────────┐
│ [Logo]  HR System                    [User Menu] [Notifications] │
├──────────────────────────────────────────────────────────────────┤
│ [Nav: Home | Brukare | Assistenter | Schedule | Budget | ...]   │
├──────────────────────────────────────────────────────────────────┤
│                                                                   │
│  Assistenter                                      [+ Add Button] │
│  ──────────────────────────────────────────────────────────────  │
│                                                                   │
│  [Search Box]          [Filter: Status ▾] [Filter: Agreement ▾] │
│                                                                   │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │ Name        | Status  | Agreement    | Competencies | [...] ││
│  ├─────────────────────────────────────────────────────────────┤│
│  │ Name        | Status  | Agreement    | Competencies | [...] ││
│  ├─────────────────────────────────────────────────────────────┤│
│  │ Name        | Status  | Agreement    | Competencies | [...] ││
│  ├─────────────────────────────────────────────────────────────┤│
│  │ Name        | Status  | Agreement    | Competencies | [...] ││
│  ├─────────────────────────────────────────────────────────────┤│
│  │ Name        | Status  | Agreement    | Competencies | [...] ││
│  └─────────────────────────────────────────────────────────────┘│
│                                                                   │
│  [Pagination Controls]                                           │
│                                                                   │
└──────────────────────────────────────────────────────────────────┘
```

---

## 5. Assistent Detail Page

```
┌──────────────────────────────────────────────────────────────────┐
│ [Logo]  HR System                    [User Menu] [Notifications] │
├──────────────────────────────────────────────────────────────────┤
│ [Nav: Home | Brukare | Assistenter | Schedule | Budget | ...]   │
├──────────────────────────────────────────────────────────────────┤
│                                                                   │
│  [< Back]    Assistent Name                        [Edit] [•••]  │
│  ──────────────────────────────────────────────────────────────  │
│                                                                   │
│  [Tab: Overview] [Tab: Competencies] [Tab: Schedule] [Tab: Time] │
│                                                                   │
│  ┌────────────────────────────┐  ┌──────────────────────────────┐│
│  │                            │  │                              ││
│  │  Personal Information      │  │  Employment Details          ││
│  │  - Field: Value            │  │  - Start date                ││
│  │  - Field: Value            │  │  - Agreement type            ││
│  │  - Field: Value            │  │  - Status                    ││
│  │                            │  │                              ││
│  └────────────────────────────┘  └──────────────────────────────┘│
│                                                                   │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │                                                             ││
│  │  Competencies                               [+ Add]         ││
│  │  ┌────────────────────────────────────────────────────────┐││
│  │  │ Type          | Certificate # | Expiry    | [Actions]  │││
│  │  ├────────────────────────────────────────────────────────┤││
│  │  │ Type          | Certificate # | Expiry    | [Actions]  │││
│  │  └────────────────────────────────────────────────────────┘││
│  └─────────────────────────────────────────────────────────────┘│
│                                                                   │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │                                                             ││
│  │  Notification Preferences                                   ││
│  │  - Preference: Value                                        ││
│  │  - Preference: Value                                        ││
│  │                                                             ││
│  └─────────────────────────────────────────────────────────────┘│
│                                                                   │
└──────────────────────────────────────────────────────────────────┘
```

---

## 6. Beslut (LSS Decisions) List Page

```
┌──────────────────────────────────────────────────────────────────┐
│ [Logo]  HR System                    [User Menu] [Notifications] │
├──────────────────────────────────────────────────────────────────┤
│ [Nav: Home | Brukare | Assistenter | Schedule | Budget | ...]   │
├──────────────────────────────────────────────────────────────────┤
│                                                                   │
│  Beslut (LSS Decisions)                           [+ Add Button] │
│  ──────────────────────────────────────────────────────────────  │
│                                                                   │
│  [Search Box]                [Filter: Status ▾] [Filter: User ▾]│
│                                                                   │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │ Beslut # | Brukare | Hours/Week | Valid Until | Status | ••• ││
│  ├─────────────────────────────────────────────────────────────┤│
│  │ Beslut # | Brukare | Hours/Week | Valid Until | Status | ••• ││
│  ├─────────────────────────────────────────────────────────────┤│
│  │ Beslut # | Brukare | Hours/Week | Valid Until | Status | ••• ││
│  ├─────────────────────────────────────────────────────────────┤│
│  │ Beslut # | Brukare | Hours/Week | Valid Until | Status | ••• ││
│  ├─────────────────────────────────────────────────────────────┤│
│  │ Beslut # | Brukare | Hours/Week | Valid Until | Status | ••• ││
│  └─────────────────────────────────────────────────────────────┘│
│                                                                   │
│  [Pagination Controls]                                           │
│                                                                   │
└──────────────────────────────────────────────────────────────────┘
```

---

## 7. Beslut Detail Page

```
┌──────────────────────────────────────────────────────────────────┐
│ [Logo]  HR System                    [User Menu] [Notifications] │
├──────────────────────────────────────────────────────────────────┤
│ [Nav: Home | Brukare | Assistenter | Schedule | Budget | ...]   │
├──────────────────────────────────────────────────────────────────┤
│                                                                   │
│  [< Back]    Beslut #12345                         [Edit] [•••]  │
│  ──────────────────────────────────────────────────────────────  │
│                                                                   │
│  [Tab: Details] [Tab: Hours Breakdown] [Tab: History]            │
│                                                                   │
│  ┌────────────────────────────┐  ┌──────────────────────────────┐│
│  │                            │  │                              ││
│  │  Decision Information      │  │  Period Information          ││
│  │  - Beslut #                │  │  - Period start              ││
│  │  - Brukare                 │  │  - Period end                ││
│  │  - Hours/week              │  │  - Total days                ││
│  │  - Status                  │  │  - Days remaining            ││
│  │                            │  │                              ││
│  └────────────────────────────┘  └──────────────────────────────┘│
│                                                                   │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │                                                             ││
│  │  Hours Breakdown                                            ││
│  │  - Aktiv tid: XX hours                                      ││
│  │  - Väntetid: XX hours                                       ││
│  │  - Beredskapstid: XX hours                                  ││
│  │                                                             ││
│  └─────────────────────────────────────────────────────────────┘│
│                                                                   │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │                                                             ││
│  │  Change History                                             ││
│  │  - Date | User | Action | Details                           ││
│  │  - Date | User | Action | Details                           ││
│  │                                                             ││
│  └─────────────────────────────────────────────────────────────┘│
│                                                                   │
└──────────────────────────────────────────────────────────────────┘
```

---

## 8. Grundschema (Base Schedule Template) Page

```
┌──────────────────────────────────────────────────────────────────┐
│ [Logo]  HR System                    [User Menu] [Notifications] │
├──────────────────────────────────────────────────────────────────┤
│ [Nav: Home | Brukare | Assistenter | Schedule | Budget | ...]   │
├──────────────────────────────────────────────────────────────────┤
│                                                                   │
│  Grundschema                                                      │
│  ──────────────────────────────────────────────────────────────  │
│                                                                   │
│  [Brukare Select ▾]  [Week Pattern: 1▾]  [View: Multi-week]      │
│                                                                   │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │                                                             ││
│  │  Budget Metrics Bar                                         ││
│  │  [████████░░░░░░] XX% utilized                              ││
│  │  Scheduled: XX hrs | Converted: XX hrs | Remaining: XX hrs  ││
│  │                                                             ││
│  └─────────────────────────────────────────────────────────────┘│
│                                                                   │
│  Week 1                                                           │
│  ┌──────┬──────┬──────┬──────┬──────┬──────┬──────┐            │
│  │ Mon  │ Tue  │ Wed  │ Thu  │ Fri  │ Sat  │ Sun  │            │
│  ├──────┼──────┼──────┼──────┼──────┼──────┼──────┤            │
│  │[Shft]│[Shft]│      │[Shft]│[Shft]│[Shft]│      │            │
│  │[Shft]│      │[Shft]│      │      │[Shft]│[Shft]│            │
│  │      │[Shft]│[Shft]│[Shft]│[Shft]│      │      │            │
│  └──────┴──────┴──────┴──────┴──────┴──────┴──────┘            │
│                                                                   │
│  [Week 2, Week 3, Week 4 if multi-week pattern...]               │
│                                                                   │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │ Shift Details (when selected)                               ││
│  │ Time: XX:XX - XX:XX | Type: [Type] | Assistent: [Name/None] ││
│  └─────────────────────────────────────────────────────────────┘│
│                                                                   │
└──────────────────────────────────────────────────────────────────┘
```

---

## 9. Schedule (Weekly Calendar) Page

```
┌──────────────────────────────────────────────────────────────────┐
│ [Logo]  HR System                    [User Menu] [Notifications] │
├──────────────────────────────────────────────────────────────────┤
│ [Nav: Home | Brukare | Assistenter | Schedule | Budget | ...]   │
├──────────────────────────────────────────────────────────────────┤
│                                                                   │
│  Schedule                                                         │
│  ──────────────────────────────────────────────────────────────  │
│                                                                   │
│  [< Prev Week]  Week 42, 2025  [Next Week >]  [Today]  [+ Add]  │
│                                                                   │
│  [View: Week ▾] [Filter: Brukare ▾] [Filter: Assistent ▾]       │
│                                                                   │
│  ┌──────────────────────────────────────────────────────────────┐│
│  │     │ Mon   │ Tue   │ Wed   │ Thu   │ Fri   │ Sat   │ Sun   │││
│  ├─────┼───────┼───────┼───────┼───────┼───────┼───────┼───────┤││
│  │08:00│[Shift]│       │       │[Shift]│[Shift]│       │       │││
│  │     │ User1 │       │       │ User2 │ User1 │       │       │││
│  ├─────┼───────┼───────┼───────┼───────┼───────┼───────┼───────┤││
│  │10:00│       │[Shift]│[Shift]│       │       │[Shift]│       │││
│  │     │       │ User2 │ User1 │       │       │ User3 │       │││
│  ├─────┼───────┼───────┼───────┼───────┼───────┼───────┼───────┤││
│  │12:00│[Shift]│       │       │[Shift]│[Shift]│       │[Shift]│││
│  │     │ User3 │       │       │ User1 │ User2 │       │ User1 │││
│  ├─────┼───────┼───────┼───────┼───────┼───────┼───────┼───────┤││
│  │ ... │  ...  │  ...  │  ...  │  ...  │  ...  │  ...  │  ...  │││
│  └──────────────────────────────────────────────────────────────┘│
│                                                                   │
│  Legend: [Aktiv] [Väntetid] [Beredskapstid] [!Conflict]          │
│                                                                   │
└──────────────────────────────────────────────────────────────────┘
```

---

## 10. Budget Dashboard Page

```
┌──────────────────────────────────────────────────────────────────┐
│ [Logo]  HR System                    [User Menu] [Notifications] │
├──────────────────────────────────────────────────────────────────┤
│ [Nav: Home | Brukare | Assistenter | Schedule | Budget | ...]   │
├──────────────────────────────────────────────────────────────────┤
│                                                                   │
│  Budget Dashboard                                                 │
│  ──────────────────────────────────────────────────────────────  │
│                                                                   │
│  [Period Select ▾]  [Filter: Status ▾]  [Export]                │
│                                                                   │
│  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐ │
│  │                 │  │                 │  │                 │ │
│  │  Total Budget   │  │  Total Used     │  │  Avg Usage %    │ │
│  │  [XX,XXX hrs]   │  │  [XX,XXX hrs]   │  │  [XX%]          │ │
│  │                 │  │                 │  │                 │ │
│  └─────────────────┘  └─────────────────┘  └─────────────────┘ │
│                                                                   │
│  ┌──────────────────────────────────────────────────────────────┐│
│  │                                                              ││
│  │  [Budget Trend Chart - Line/Bar Graph]                      ││
│  │                                                              ││
│  │                                                              ││
│  └──────────────────────────────────────────────────────────────┘│
│                                                                   │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │ Brukare   | Budget | Used  | % Used | Status  | Remaining  ││
│  ├─────────────────────────────────────────────────────────────┤│
│  │ Name      | XX hrs | XX hrs| XX%    | [Status]| XX hrs     ││
│  ├─────────────────────────────────────────────────────────────┤│
│  │ Name      | XX hrs | XX hrs| XX%    | [Status]| XX hrs     ││
│  ├─────────────────────────────────────────────────────────────┤│
│  │ Name      | XX hrs | XX hrs| XX%    | [Status]| XX hrs     ││
│  └─────────────────────────────────────────────────────────────┘│
│                                                                   │
└──────────────────────────────────────────────────────────────────┘
```

---

## 11. Compliance Page

```
┌──────────────────────────────────────────────────────────────────┐
│ [Logo]  HR System                    [User Menu] [Notifications] │
├──────────────────────────────────────────────────────────────────┤
│ [Nav: Home | Brukare | Assistenter | Schedule | Budget | ...]   │
├──────────────────────────────────────────────────────────────────┤
│                                                                   │
│  Compliance                                                       │
│  ──────────────────────────────────────────────────────────────  │
│                                                                   │
│  [Tab: Violations] [Tab: Rules]                                  │
│                                                                   │
│  [Filter: Severity ▾] [Filter: Assistent ▾] [Filter: Date Range]│
│                                                                   │
│  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐ │
│  │                 │  │                 │  │                 │ │
│  │  Total          │  │  Critical       │  │  Warnings       │ │
│  │  Violations     │  │  Violations     │  │  [XX]           │ │
│  │  [XX]           │  │  [XX]           │  │                 │ │
│  └─────────────────┘  └─────────────────┘  └─────────────────┘ │
│                                                                   │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │ Date | Assistent | Rule | Severity | Required | Actual | ••• ││
│  ├─────────────────────────────────────────────────────────────┤│
│  │ XX   | Name      | Rule | [Sever.] | Value    | Value  | ••• ││
│  ├─────────────────────────────────────────────────────────────┤│
│  │ XX   | Name      | Rule | [Sever.] | Value    | Value  | ••• ││
│  ├─────────────────────────────────────────────────────────────┤│
│  │ XX   | Name      | Rule | [Sever.] | Value    | Value  | ••• ││
│  └─────────────────────────────────────────────────────────────┘│
│                                                                   │
│  [Pagination Controls]                                           │
│                                                                   │
└──────────────────────────────────────────────────────────────────┘
```

---

## 12. Rate Tables List Page

```
┌──────────────────────────────────────────────────────────────────┐
│ [Logo]  HR System                    [User Menu] [Notifications] │
├──────────────────────────────────────────────────────────────────┤
│ [Nav: Home | Brukare | Assistenter | Schedule | Budget | ...]   │
├──────────────────────────────────────────────────────────────────┤
│                                                                   │
│  Organization > Rate Tables                       [+ Add Button] │
│  ──────────────────────────────────────────────────────────────  │
│                                                                   │
│  [Filter: Agreement ▾] [Filter: Status ▾]                        │
│                                                                   │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │ Name      | Agreement   | Effective | Status    | [Actions] ││
│  ├─────────────────────────────────────────────────────────────┤│
│  │ Table     | Type        | From-To   | [Status]  | [Edit]    ││
│  ├─────────────────────────────────────────────────────────────┤│
│  │ Table     | Type        | From-To   | [Status]  | [Edit]    ││
│  ├─────────────────────────────────────────────────────────────┤│
│  │ Table     | Type        | From-To   | [Status]  | [Edit]    ││
│  ├─────────────────────────────────────────────────────────────┤│
│  │ Table     | Type        | From-To   | [Status]  | [Edit]    ││
│  └─────────────────────────────────────────────────────────────┘│
│                                                                   │
│  [Pagination Controls]                                           │
│                                                                   │
└──────────────────────────────────────────────────────────────────┘
```

---

## 13. Rate Table Detail Page

```
┌──────────────────────────────────────────────────────────────────┐
│ [Logo]  HR System                    [User Menu] [Notifications] │
├──────────────────────────────────────────────────────────────────┤
│ [Nav: Home | Brukare | Assistenter | Schedule | Budget | ...]   │
├──────────────────────────────────────────────────────────────────┤
│                                                                   │
│  [< Back]    Rate Table Name                       [Edit] [•••]  │
│  ──────────────────────────────────────────────────────────────  │
│                                                                   │
│  [Tab: Details] [Tab: Compliance Rules] [Tab: History]           │
│                                                                   │
│  ┌────────────────────────────┐  ┌──────────────────────────────┐│
│  │                            │  │                              ││
│  │  Basic Information         │  │  Validity Period             ││
│  │  - Agreement type          │  │  - Effective from            ││
│  │  - Base hourly rate        │  │  - Effective to              ││
│  │  - Status                  │  │  - Status                    ││
│  │                            │  │                              ││
│  └────────────────────────────┘  └──────────────────────────────┘│
│                                                                   │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │                                                             ││
│  │  OB-tillägg (Overtime Supplements)                          ││
│  │  - Kväll (Evening): XX%                                     ││
│  │  - Natt (Night): XX%                                        ││
│  │  - Helg (Weekend): XX%                                      ││
│  │                                                             ││
│  └─────────────────────────────────────────────────────────────┘│
│                                                                   │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │                                                             ││
│  │  Multipliers                                                ││
│  │  - Väntetid: X.XXX                                          ││
│  │  - Beredskapstid: X.XXX                                     ││
│  │                                                             ││
│  └─────────────────────────────────────────────────────────────┘│
│                                                                   │
└──────────────────────────────────────────────────────────────────┘
```

---

## Navigation Structure

```
Main Navigation:
├── Home (Dashboard)
├── Brukare
│   ├── List View
│   └── Detail View
│       ├── Overview
│       ├── Beslut
│       ├── Schedule
│       └── Documents
├── Assistenter
│   ├── List View
│   └── Detail View
│       ├── Overview
│       ├── Competencies
│       ├── Schedule
│       └── Time Tracking
├── Beslut
│   ├── List View
│   └── Detail View
├── Grundschema (Base Schedule)
├── Schedule (Actual Schedule)
├── Budget Dashboard
├── Compliance
│   ├── Violations
│   └── Rules
└── Organization
    └── Rate Tables
        ├── List View
        └── Detail View
```

---

## Common UI Elements

### Repeated Components:
- **Header**: Logo, System Name, User Menu, Notifications
- **Navigation Bar**: Horizontal tabs for main sections
- **Page Header**: Title, Action Buttons (Add, Edit, More)
- **Filters**: Search, Dropdown filters
- **Tables**: Sortable columns, Row actions, Pagination
- **Cards**: Metric cards, Information cards
- **Forms**: Input fields, Selects, Date pickers
- **Modals**: For quick actions and confirmations
- **Status Badges**: Color-coded status indicators

---

## Notes
- All wireframes use a consistent layout with header and navigation
- Responsive design considerations: Tables may convert to cards on mobile
- Action buttons follow consistent patterns (+ for add, ••• for more)
- Status indicators use color coding (green/yellow/orange/red)
- All list views include search, filtering, and pagination
- Detail views use tabs for organizing related information
