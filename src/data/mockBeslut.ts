import type { LSSBeslut, BeslutAuditLog } from '../types';

// Helper to calculate 6-month period (184 days)
const calculate6MonthPeriod = (startDate: Date) => {
  const periodEnd = new Date(startDate);
  periodEnd.setDate(periodEnd.getDate() + 184);

  const today = new Date();
  const daysRemaining = Math.max(0, Math.ceil((periodEnd.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)));

  return {
    periodStart: startDate,
    periodEnd,
    totalDays: 184,
    daysRemaining,
  };
};

const getBeslutStatus = (giltigFran: Date, giltigTill: Date): 'active' | 'expired' | 'upcoming' => {
  const today = new Date();
  if (today < giltigFran) return 'upcoming';
  if (today > giltigTill) return 'expired';
  return 'active';
};

export const mockBeslut: LSSBeslut[] = [
  // Anna Andersson - 24/7 coverage with high hours
  {
    beslutId: 'beslut-001',
    beslutsnummer: 'FK-2024-001-A',
    brukareId: 'brukare-001',
    giltigFran: new Date('2024-01-15'),
    giltigTill: new Date('2025-01-14'),
    timmarPerVecka: 168, // 24/7 coverage
    aktivTidHours: 120,
    vantetidHours: 28,
    beredskapstidHours: 20,
    requires24_7Coverage: true,
    status: getBeslutStatus(new Date('2024-01-15'), new Date('2025-01-14')),
    ...calculate6MonthPeriod(new Date('2024-07-15')), // Current 6-month period
    version: 1,
    createdAt: new Date('2024-01-10'),
    createdBy: 'FK Handläggare',
  },
  // Erik Eriksson - 24/7 coverage
  {
    beslutId: 'beslut-002',
    beslutsnummer: 'FK-2024-002-E',
    brukareId: 'brukare-002',
    giltigFran: new Date('2024-02-01'),
    giltigTill: new Date('2025-01-31'),
    timmarPerVecka: 168,
    aktivTidHours: 110,
    vantetidHours: 36,
    beredskapstidHours: 22,
    requires24_7Coverage: true,
    status: getBeslutStatus(new Date('2024-02-01'), new Date('2025-01-31')),
    ...calculate6MonthPeriod(new Date('2024-08-01')),
    version: 1,
    createdAt: new Date('2024-01-25'),
    createdBy: 'FK Handläggare',
  },
  // Sofia Svensson - Daytime only
  {
    beslutId: 'beslut-003',
    beslutsnummer: 'FK-2023-045-S',
    brukareId: 'brukare-003',
    giltigFran: new Date('2023-11-10'),
    giltigTill: new Date('2024-11-09'),
    timmarPerVecka: 80,
    aktivTidHours: 70,
    vantetidHours: 10,
    requires24_7Coverage: false,
    status: getBeslutStatus(new Date('2023-11-10'), new Date('2024-11-09')),
    ...calculate6MonthPeriod(new Date('2024-05-10')),
    version: 2, // Updated beslut
    parentVersionId: 'beslut-003-v1',
    createdAt: new Date('2024-05-05'),
    createdBy: 'FK Handläggare',
  },
  // Johan Johansson - 24/7 with high medical needs
  {
    beslutId: 'beslut-004',
    beslutsnummer: 'FK-2023-089-J',
    brukareId: 'brukare-004',
    giltigFran: new Date('2023-09-20'),
    giltigTill: new Date('2024-09-19'),
    timmarPerVecka: 168,
    aktivTidHours: 130,
    vantetidHours: 24,
    beredskapstidHours: 14,
    requires24_7Coverage: true,
    status: getBeslutStatus(new Date('2023-09-20'), new Date('2024-09-19')),
    ...calculate6MonthPeriod(new Date('2024-03-20')),
    version: 1,
    createdAt: new Date('2023-09-15'),
    createdBy: 'FK Handläggare',
  },
  // Lisa Larsson - Recent beslut
  {
    beslutId: 'beslut-005',
    beslutsnummer: 'FK-2024-025-L',
    brukareId: 'brukare-005',
    giltigFran: new Date('2024-03-15'),
    giltigTill: new Date('2025-03-14'),
    timmarPerVecka: 168,
    aktivTidHours: 100,
    vantetidHours: 40,
    beredskapstidHours: 28,
    requires24_7Coverage: true,
    status: getBeslutStatus(new Date('2024-03-15'), new Date('2025-03-14')),
    ...calculate6MonthPeriod(new Date('2024-09-15')),
    version: 1,
    createdAt: new Date('2024-03-10'),
    createdBy: 'FK Handläggare',
  },
];

// Historical beslut for version history
export const mockHistoricalBeslut: LSSBeslut[] = [
  {
    beslutId: 'beslut-003-v1',
    beslutsnummer: 'FK-2023-045-S',
    brukareId: 'brukare-003',
    giltigFran: new Date('2023-11-10'),
    giltigTill: new Date('2024-05-09'),
    timmarPerVecka: 75, // Lower hours in previous beslut
    aktivTidHours: 65,
    vantetidHours: 10,
    requires24_7Coverage: false,
    status: 'expired',
    ...calculate6MonthPeriod(new Date('2023-11-10')),
    version: 1,
    createdAt: new Date('2023-11-05'),
    createdBy: 'FK Handläggare',
  },
];

export const mockBeslutAuditLog: BeslutAuditLog[] = [
  {
    auditId: 'audit-001',
    beslutId: 'beslut-003',
    userId: 'user-001',
    userName: 'Koordinator Maria Nilsson',
    action: 'updated',
    oldValues: { timmarPerVecka: 75, aktivTidHours: 65 },
    newValues: { timmarPerVecka: 80, aktivTidHours: 70 },
    timestamp: new Date('2024-05-05'),
  },
  {
    auditId: 'audit-002',
    beslutId: 'beslut-001',
    userId: 'user-001',
    userName: 'Koordinator Maria Nilsson',
    action: 'created',
    oldValues: {},
    newValues: {
      beslutsnummer: 'FK-2024-001-A',
      timmarPerVecka: 168,
      giltigFran: new Date('2024-01-15'),
    },
    timestamp: new Date('2024-01-10'),
  },
  {
    auditId: 'audit-003',
    beslutId: 'beslut-002',
    userId: 'user-001',
    userName: 'Koordinator Maria Nilsson',
    action: 'created',
    oldValues: {},
    newValues: {
      beslutsnummer: 'FK-2024-002-E',
      timmarPerVecka: 168,
      giltigFran: new Date('2024-02-01'),
    },
    timestamp: new Date('2024-01-25'),
  },
];
