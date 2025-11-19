import type { Shift, ShiftType, ShiftStatus, CoverageInfo } from '../types';

// Helper to create shifts
const createShift = (
  id: string,
  brukareId: string,
  assistentId: string | null,
  date: Date,
  startHour: number,
  endHour: number,
  shiftType: ShiftType,
  status: ShiftStatus = 'published'
): Shift => {
  const start = new Date(date);
  start.setHours(startHour, 0, 0, 0);
  const end = new Date(date);
  end.setHours(endHour, 0, 0, 0);

  const hours = endHour - startHour;

  return {
    shiftId: id,
    brukareId,
    assistentId,
    shiftType,
    startTime: start,
    endTime: end,
    scheduledHours: hours,
    status,
    createdAt: new Date(),
    createdBy: 'Koordinator Maria Nilsson',
  };
};

// Get date for current week + offset
const getDate = (daysOffset: number): Date => {
  const today = new Date();
  const date = new Date(today);
  date.setDate(date.getDate() + daysOffset);
  return date;
};

export const mockShifts: Shift[] = [
  // Week -1 (last week) - Anna Andersson (brukare-001)
  createShift('shift-001', 'brukare-001', 'assistant-001', getDate(-7), 6, 14, 'aktiv'),
  createShift('shift-002', 'brukare-001', 'assistant-002', getDate(-7), 14, 22, 'aktiv'),
  createShift('shift-003', 'brukare-001', 'assistant-003', getDate(-7), 22, 6, 'väntetid'),

  createShift('shift-004', 'brukare-001', 'assistant-001', getDate(-6), 6, 14, 'aktiv'),
  createShift('shift-005', 'brukare-001', 'assistant-004', getDate(-6), 14, 22, 'aktiv'),
  createShift('shift-006', 'brukare-001', 'assistant-003', getDate(-6), 22, 6, 'beredskapstid'),

  createShift('shift-007', 'brukare-001', 'assistant-002', getDate(-5), 6, 14, 'aktiv'),
  createShift('shift-008', 'brukare-001', 'assistant-001', getDate(-5), 14, 22, 'aktiv'),
  createShift('shift-009', 'brukare-001', 'assistant-004', getDate(-5), 22, 6, 'väntetid'),

  createShift('shift-010', 'brukare-001', 'assistant-003', getDate(-4), 6, 14, 'aktiv'),
  createShift('shift-011', 'brukare-001', 'assistant-002', getDate(-4), 14, 22, 'aktiv'),
  createShift('shift-012', 'brukare-001', 'assistant-001', getDate(-4), 22, 6, 'beredskapstid'),

  createShift('shift-013', 'brukare-001', 'assistant-004', getDate(-3), 6, 14, 'aktiv'),
  createShift('shift-014', 'brukare-001', 'assistant-003', getDate(-3), 14, 22, 'aktiv'),
  createShift('shift-015', 'brukare-001', 'assistant-002', getDate(-3), 22, 6, 'väntetid'),

  createShift('shift-016', 'brukare-001', 'assistant-001', getDate(-2), 6, 14, 'aktiv'),
  createShift('shift-017', 'brukare-001', 'assistant-004', getDate(-2), 14, 22, 'aktiv'),
  createShift('shift-018', 'brukare-001', 'assistant-003', getDate(-2), 22, 6, 'beredskapstid'),

  createShift('shift-019', 'brukare-001', 'assistant-002', getDate(-1), 6, 14, 'aktiv'),
  createShift('shift-020', 'brukare-001', 'assistant-001', getDate(-1), 14, 22, 'aktiv'),
  createShift('shift-021', 'brukare-001', 'assistant-004', getDate(-1), 22, 6, 'väntetid'),

  // Current week - Anna Andersson
  createShift('shift-022', 'brukare-001', 'assistant-001', getDate(0), 6, 14, 'aktiv'),
  createShift('shift-023', 'brukare-001', 'assistant-003', getDate(0), 14, 22, 'aktiv'),
  createShift('shift-024', 'brukare-001', 'assistant-002', getDate(0), 22, 6, 'beredskapstid'),

  createShift('shift-025', 'brukare-001', 'assistant-004', getDate(1), 6, 14, 'aktiv'),
  createShift('shift-026', 'brukare-001', 'assistant-001', getDate(1), 14, 22, 'aktiv'),
  createShift('shift-027', 'brukare-001', 'assistant-003', getDate(1), 22, 6, 'väntetid'),

  createShift('shift-028', 'brukare-001', 'assistant-002', getDate(2), 6, 14, 'aktiv'),
  createShift('shift-029', 'brukare-001', 'assistant-004', getDate(2), 14, 22, 'aktiv'),
  createShift('shift-030', 'brukare-001', 'assistant-001', getDate(2), 22, 6, 'beredskapstid'),

  createShift('shift-031', 'brukare-001', 'assistant-003', getDate(3), 6, 14, 'aktiv'),
  createShift('shift-032', 'brukare-001', 'assistant-002', getDate(3), 14, 22, 'aktiv'),
  createShift('shift-033', 'brukare-001', null, getDate(3), 22, 6, 'väntetid', 'draft'), // Unassigned

  createShift('shift-034', 'brukare-001', 'assistant-004', getDate(4), 6, 14, 'aktiv'),
  createShift('shift-035', 'brukare-001', 'assistant-001', getDate(4), 14, 22, 'aktiv'),
  createShift('shift-036', 'brukare-001', null, getDate(4), 22, 6, 'beredskapstid', 'draft'), // Unassigned

  createShift('shift-037', 'brukare-001', 'assistant-003', getDate(5), 6, 14, 'aktiv'),
  createShift('shift-038', 'brukare-001', null, getDate(5), 14, 22, 'aktiv', 'draft'), // Unassigned
  createShift('shift-039', 'brukare-001', 'assistant-002', getDate(5), 22, 6, 'väntetid'),

  createShift('shift-040', 'brukare-001', 'assistant-001', getDate(6), 6, 14, 'aktiv'),
  createShift('shift-041', 'brukare-001', 'assistant-004', getDate(6), 14, 22, 'aktiv'),
  createShift('shift-042', 'brukare-001', 'assistant-003', getDate(6), 22, 6, 'beredskapstid'),

  // Next week - Anna Andersson
  createShift('shift-043', 'brukare-001', null, getDate(7), 6, 14, 'aktiv', 'draft'),
  createShift('shift-044', 'brukare-001', null, getDate(7), 14, 22, 'aktiv', 'draft'),
  createShift('shift-045', 'brukare-001', null, getDate(7), 22, 6, 'väntetid', 'draft'),

  // Erik Eriksson (brukare-002) - Current week
  createShift('shift-100', 'brukare-002', 'assistant-002', getDate(0), 7, 15, 'aktiv'),
  createShift('shift-101', 'brukare-002', 'assistant-005', getDate(0), 15, 23, 'aktiv'),
  createShift('shift-102', 'brukare-002', 'assistant-002', getDate(0), 23, 7, 'väntetid'),

  createShift('shift-103', 'brukare-002', 'assistant-005', getDate(1), 7, 15, 'aktiv'),
  createShift('shift-104', 'brukare-002', 'assistant-002', getDate(1), 15, 23, 'aktiv'),
  createShift('shift-105', 'brukare-002', 'assistant-005', getDate(1), 23, 7, 'beredskapstid'),

  createShift('shift-106', 'brukare-002', 'assistant-002', getDate(2), 7, 15, 'aktiv'),
  createShift('shift-107', 'brukare-002', 'assistant-005', getDate(2), 15, 23, 'aktiv'),
  createShift('shift-108', 'brukare-002', 'assistant-002', getDate(2), 23, 7, 'väntetid'),

  createShift('shift-109', 'brukare-002', 'assistant-005', getDate(3), 7, 15, 'aktiv'),
  createShift('shift-110', 'brukare-002', 'assistant-002', getDate(3), 15, 23, 'aktiv'),
  createShift('shift-111', 'brukare-002', 'assistant-005', getDate(3), 23, 7, 'beredskapstid'),

  createShift('shift-112', 'brukare-002', 'assistant-002', getDate(4), 7, 15, 'aktiv'),
  createShift('shift-113', 'brukare-002', null, getDate(4), 15, 23, 'aktiv', 'draft'),
  createShift('shift-114', 'brukare-002', 'assistant-005', getDate(4), 23, 7, 'väntetid'),

  // Sofia Svensson (brukare-003) - Daytime only
  createShift('shift-200', 'brukare-003', 'assistant-003', getDate(0), 8, 12, 'aktiv'),
  createShift('shift-201', 'brukare-003', 'assistant-003', getDate(0), 13, 17, 'aktiv'),

  createShift('shift-202', 'brukare-003', 'assistant-003', getDate(1), 8, 12, 'aktiv'),
  createShift('shift-203', 'brukare-003', 'assistant-003', getDate(1), 13, 17, 'aktiv'),

  createShift('shift-204', 'brukare-003', 'assistant-003', getDate(2), 8, 12, 'aktiv'),
  createShift('shift-205', 'brukare-003', 'assistant-003', getDate(2), 13, 17, 'aktiv'),

  createShift('shift-206', 'brukare-003', 'assistant-003', getDate(3), 8, 12, 'aktiv'),
  createShift('shift-207', 'brukare-003', 'assistant-003', getDate(3), 13, 17, 'aktiv'),

  createShift('shift-208', 'brukare-003', 'assistant-003', getDate(4), 8, 12, 'aktiv'),
  createShift('shift-209', 'brukare-003', 'assistant-003', getDate(4), 13, 17, 'aktiv'),

  createShift('shift-210', 'brukare-003', 'assistant-003', getDate(5), 8, 12, 'aktiv'),
  createShift('shift-211', 'brukare-003', 'assistant-003', getDate(5), 13, 17, 'aktiv'),

  // Johan Johansson (brukare-004) - High medical needs
  createShift('shift-300', 'brukare-004', 'assistant-004', getDate(0), 6, 14, 'aktiv'),
  createShift('shift-301', 'brukare-004', 'assistant-006', getDate(0), 14, 22, 'aktiv'),
  createShift('shift-302', 'brukare-004', 'assistant-004', getDate(0), 22, 6, 'väntetid'),

  createShift('shift-303', 'brukare-004', 'assistant-006', getDate(1), 6, 14, 'aktiv'),
  createShift('shift-304', 'brukare-004', 'assistant-004', getDate(1), 14, 22, 'aktiv'),
  createShift('shift-305', 'brukare-004', 'assistant-006', getDate(1), 22, 6, 'beredskapstid'),

  // Lisa Larsson (brukare-005)
  createShift('shift-400', 'brukare-005', 'assistant-005', getDate(0), 6, 14, 'aktiv'),
  createShift('shift-401', 'brukare-005', 'assistant-007', getDate(0), 14, 22, 'aktiv'),
  createShift('shift-402', 'brukare-005', 'assistant-005', getDate(0), 22, 6, 'väntetid'),

  createShift('shift-403', 'brukare-005', 'assistant-007', getDate(1), 6, 14, 'aktiv'),
  createShift('shift-404', 'brukare-005', 'assistant-005', getDate(1), 14, 22, 'aktiv'),
  createShift('shift-405', 'brukare-005', 'assistant-007', getDate(1), 22, 6, 'beredskapstid'),
];

// Mock coverage calculations
export const mockCoverageInfo: CoverageInfo[] = [
  {
    brukareId: 'brukare-001',
    weekStart: getDate(0),
    weekEnd: getDate(6),
    approvedHours: 168,
    scheduledHours: 156, // Missing 12 hours (3 unassigned night shifts)
    percentage: 92.9,
    status: 'warning',
    gaps: [
      { date: getDate(3), hours: 8 },
      { date: getDate(4), hours: 8 },
      { date: getDate(5), hours: 8 },
      { date: getDate(7), hours: 24 }, // Full day next week
    ],
  },
  {
    brukareId: 'brukare-002',
    weekStart: getDate(0),
    weekEnd: getDate(6),
    approvedHours: 168,
    scheduledHours: 160,
    percentage: 95.2,
    status: 'warning',
    gaps: [
      { date: getDate(4), hours: 8 },
    ],
  },
  {
    brukareId: 'brukare-003',
    weekStart: getDate(0),
    weekEnd: getDate(6),
    approvedHours: 80,
    scheduledHours: 80,
    percentage: 100,
    status: 'sufficient',
    gaps: [],
  },
  {
    brukareId: 'brukare-004',
    weekStart: getDate(0),
    weekEnd: getDate(6),
    approvedHours: 168,
    scheduledHours: 96, // Only 2 days scheduled so far
    percentage: 57.1,
    status: 'critical',
    gaps: [
      { date: getDate(2), hours: 24 },
      { date: getDate(3), hours: 24 },
      { date: getDate(4), hours: 24 },
      { date: getDate(5), hours: 24 },
      { date: getDate(6), hours: 24 },
    ],
  },
  {
    brukareId: 'brukare-005',
    weekStart: getDate(0),
    weekEnd: getDate(6),
    approvedHours: 168,
    scheduledHours: 96,
    percentage: 57.1,
    status: 'critical',
    gaps: [
      { date: getDate(2), hours: 24 },
      { date: getDate(3), hours: 24 },
      { date: getDate(4), hours: 24 },
      { date: getDate(5), hours: 24 },
      { date: getDate(6), hours: 24 },
    ],
  },
];
