import type {
  GrundschemaTemplate,
  TemplateShift,
  UtilizationMetrics,
  AssistentAllocation,
  BudgetStatus,
  ShiftTypeBreakdown,
  SixMonthProjection,
} from '../types';
import { mockBeslut } from './mockBeslut';
import { mockAssistents } from './mockAssistents';
import { mockBrukare } from './mockBrukare';

// Conversion rates for shift types
const CONVERSION_RATES = {
  aktiv: 1.0,
  väntetid: 0.25,
  beredskapstid: 0.143,
};

// Mock Grundschema Templates
export const mockGrundschemaTemplates: GrundschemaTemplate[] = [
  // Anna Andersson - 1 week template
  {
    templateId: 'template-001',
    brukareId: 'brukare-001',
    name: 'Standardvecka Anna',
    weekCount: 1,
    shifts: [
      // Monday
      { shiftId: 'ts-001', dayOfWeek: 0, weekNumber: 0, startTime: '07:00', endTime: '15:00', shiftType: 'aktiv', scheduledHours: 8, assistentId: 'assistant-001' },
      { shiftId: 'ts-002', dayOfWeek: 0, weekNumber: 0, startTime: '15:00', endTime: '23:00', shiftType: 'aktiv', scheduledHours: 8, assistentId: 'assistant-002' },
      { shiftId: 'ts-003', dayOfWeek: 0, weekNumber: 0, startTime: '23:00', endTime: '07:00', shiftType: 'väntetid', scheduledHours: 8, assistentId: 'assistant-001' },

      // Tuesday
      { shiftId: 'ts-004', dayOfWeek: 1, weekNumber: 0, startTime: '07:00', endTime: '15:00', shiftType: 'aktiv', scheduledHours: 8, assistentId: 'assistant-003' },
      { shiftId: 'ts-005', dayOfWeek: 1, weekNumber: 0, startTime: '15:00', endTime: '23:00', shiftType: 'aktiv', scheduledHours: 8, assistentId: 'assistant-002' },
      { shiftId: 'ts-006', dayOfWeek: 1, weekNumber: 0, startTime: '23:00', endTime: '07:00', shiftType: 'väntetid', scheduledHours: 8, assistentId: 'assistant-003' },

      // Wednesday
      { shiftId: 'ts-007', dayOfWeek: 2, weekNumber: 0, startTime: '07:00', endTime: '15:00', shiftType: 'aktiv', scheduledHours: 8, assistentId: 'assistant-001' },
      { shiftId: 'ts-008', dayOfWeek: 2, weekNumber: 0, startTime: '15:00', endTime: '23:00', shiftType: 'aktiv', scheduledHours: 8, assistentId: 'assistant-004' },
      { shiftId: 'ts-009', dayOfWeek: 2, weekNumber: 0, startTime: '23:00', endTime: '07:00', shiftType: 'väntetid', scheduledHours: 8, assistentId: 'assistant-001' },

      // Thursday
      { shiftId: 'ts-010', dayOfWeek: 3, weekNumber: 0, startTime: '07:00', endTime: '15:00', shiftType: 'aktiv', scheduledHours: 8, assistentId: 'assistant-003' },
      { shiftId: 'ts-011', dayOfWeek: 3, weekNumber: 0, startTime: '15:00', endTime: '23:00', shiftType: 'aktiv', scheduledHours: 8, assistentId: 'assistant-002' },
      { shiftId: 'ts-012', dayOfWeek: 3, weekNumber: 0, startTime: '23:00', endTime: '07:00', shiftType: 'väntetid', scheduledHours: 8, assistentId: 'assistant-003' },

      // Friday
      { shiftId: 'ts-013', dayOfWeek: 4, weekNumber: 0, startTime: '07:00', endTime: '15:00', shiftType: 'aktiv', scheduledHours: 8, assistentId: 'assistant-001' },
      { shiftId: 'ts-014', dayOfWeek: 4, weekNumber: 0, startTime: '15:00', endTime: '23:00', shiftType: 'aktiv', scheduledHours: 8, assistentId: 'assistant-004' },
      { shiftId: 'ts-015', dayOfWeek: 4, weekNumber: 0, startTime: '23:00', endTime: '07:00', shiftType: 'beredskapstid', scheduledHours: 8, assistentId: 'assistant-001' },

      // Saturday
      { shiftId: 'ts-016', dayOfWeek: 5, weekNumber: 0, startTime: '08:00', endTime: '16:00', shiftType: 'aktiv', scheduledHours: 8, assistentId: 'assistant-002' },
      { shiftId: 'ts-017', dayOfWeek: 5, weekNumber: 0, startTime: '16:00', endTime: '00:00', shiftType: 'väntetid', scheduledHours: 8, assistentId: 'assistant-003' },
      { shiftId: 'ts-018', dayOfWeek: 5, weekNumber: 0, startTime: '00:00', endTime: '08:00', shiftType: 'beredskapstid', scheduledHours: 8, assistentId: 'assistant-002' },

      // Sunday
      { shiftId: 'ts-019', dayOfWeek: 6, weekNumber: 0, startTime: '08:00', endTime: '16:00', shiftType: 'aktiv', scheduledHours: 8, assistentId: 'assistant-003' },
      { shiftId: 'ts-020', dayOfWeek: 6, weekNumber: 0, startTime: '16:00', endTime: '00:00', shiftType: 'väntetid', scheduledHours: 8, assistentId: 'assistant-004' },
      { shiftId: 'ts-021', dayOfWeek: 6, weekNumber: 0, startTime: '00:00', endTime: '08:00', shiftType: 'beredskapstid', scheduledHours: 8, assistentId: 'assistant-003' },
    ],
    createdAt: new Date('2024-10-01'),
    updatedAt: new Date('2024-10-15'),
    updatedBy: 'Koordinator Maria Nilsson',
  },

  // Erik Eriksson - 2 week template
  {
    templateId: 'template-002',
    brukareId: 'brukare-002',
    name: 'Tvåveckorsschema Erik',
    weekCount: 2,
    shifts: [
      // Week 1 - Monday
      { shiftId: 'ts-101', dayOfWeek: 0, weekNumber: 0, startTime: '06:00', endTime: '14:00', shiftType: 'aktiv', scheduledHours: 8, assistentId: 'assistant-005' },
      { shiftId: 'ts-102', dayOfWeek: 0, weekNumber: 0, startTime: '14:00', endTime: '22:00', shiftType: 'aktiv', scheduledHours: 8, assistentId: 'assistant-006' },
      { shiftId: 'ts-103', dayOfWeek: 0, weekNumber: 0, startTime: '22:00', endTime: '06:00', shiftType: 'väntetid', scheduledHours: 8, assistentId: 'assistant-005' },

      // Week 1 - Tuesday
      { shiftId: 'ts-104', dayOfWeek: 1, weekNumber: 0, startTime: '06:00', endTime: '14:00', shiftType: 'aktiv', scheduledHours: 8, assistentId: 'assistant-007' },
      { shiftId: 'ts-105', dayOfWeek: 1, weekNumber: 0, startTime: '14:00', endTime: '22:00', shiftType: 'aktiv', scheduledHours: 8, assistentId: 'assistant-006' },
      { shiftId: 'ts-106', dayOfWeek: 1, weekNumber: 0, startTime: '22:00', endTime: '06:00', shiftType: 'väntetid', scheduledHours: 8, assistentId: 'assistant-007' },

      // Simplified - Add representative shifts for remaining days
      // ... (would continue with full week pattern)
    ],
    createdAt: new Date('2024-09-15'),
    updatedAt: new Date('2024-10-01'),
    updatedBy: 'Koordinator Maria Nilsson',
  },
];

// Helper: Calculate shift type breakdown
export const calculateShiftTypeBreakdown = (shifts: TemplateShift[]): ShiftTypeBreakdown => {
  const breakdown = {
    aktiv: { scheduled: 0, converted: 0 },
    väntetid: { scheduled: 0, converted: 0 },
    beredskapstid: { scheduled: 0, converted: 0 },
  };

  shifts.forEach(shift => {
    breakdown[shift.shiftType].scheduled += shift.scheduledHours;
    breakdown[shift.shiftType].converted += shift.scheduledHours * CONVERSION_RATES[shift.shiftType];
  });

  return breakdown;
};

// Helper: Calculate utilization status
export const getUtilizationStatus = (utilizationRate: number): BudgetStatus => {
  if (utilizationRate >= 100) return 'red';
  if (utilizationRate >= 90) return 'orange';
  if (utilizationRate >= 75) return 'yellow';
  return 'green';
};

// Helper: Calculate 6-month projection
export const calculateSixMonthProjection = (
  weeklyHours: number,
  budgetPerWeek: number
): SixMonthProjection => {
  const monthNames = ['Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr'];
  const monthlyData = monthNames.map((month) => {
    // Approximate 4.33 weeks per month
    const weeksInMonth = 4.33;
    const monthlyProjected = weeklyHours * weeksInMonth;
    const monthlyBudget = budgetPerWeek * weeksInMonth;

    return {
      month,
      projectedHours: Math.round(monthlyProjected * 10) / 10,
      budgetHours: Math.round(monthlyBudget * 10) / 10,
    };
  });

  const projectedHours = weeklyHours * 26; // 6 months ≈ 26 weeks
  const budgetHours = budgetPerWeek * 26;
  const projectionPercentage = (projectedHours / budgetHours) * 100;

  return {
    projectedHours: Math.round(projectedHours * 10) / 10,
    budgetHours: Math.round(budgetHours * 10) / 10,
    projectionPercentage: Math.round(projectionPercentage * 10) / 10,
    monthlyData,
  };
};

// Helper: Calculate utilization metrics
export const calculateUtilizationMetrics = (
  template: GrundschemaTemplate
): UtilizationMetrics => {
  const brukare = mockBrukare.find(b => b.brukareId === template.brukareId);
  const beslut = mockBeslut.find(b => b.brukareId === template.brukareId);

  if (!brukare || !beslut) {
    throw new Error(`Brukare or Beslut not found for template ${template.templateId}`);
  }

  const shiftTypeBreakdown = calculateShiftTypeBreakdown(template.shifts);

  const scheduledHours = Object.values(shiftTypeBreakdown).reduce(
    (sum, type) => sum + type.scheduled,
    0
  );

  const convertedHours = Object.values(shiftTypeBreakdown).reduce(
    (sum, type) => sum + type.converted,
    0
  );

  const budgetHours = beslut.timmarPerVecka * template.weekCount;
  const utilizationRate = (convertedHours / budgetHours) * 100;
  const remainingHours = budgetHours - convertedHours;
  const status = getUtilizationStatus(utilizationRate);

  const sixMonthProjection = calculateSixMonthProjection(
    convertedHours / template.weekCount,
    beslut.timmarPerVecka
  );

  return {
    brukareId: template.brukareId,
    brukareNamn: `${brukare.fornamn} ${brukare.efternamn}`,
    budgetHours,
    scheduledHours,
    convertedHours: Math.round(convertedHours * 10) / 10,
    utilizationRate: Math.round(utilizationRate * 10) / 10,
    remainingHours: Math.round(remainingHours * 10) / 10,
    status,
    shiftTypeBreakdown,
    sixMonthProjection,
  };
};

// Helper: Calculate assistant allocations
export const calculateAssistentAllocations = (
  template: GrundschemaTemplate
): AssistentAllocation[] => {
  const assistentMap = new Map<string, {
    totalHours: number;
    shifts: TemplateShift[];
  }>();

  // Group shifts by assistant
  template.shifts.forEach(shift => {
    if (shift.assistentId) {
      const existing = assistentMap.get(shift.assistentId) || {
        totalHours: 0,
        shifts: [],
      };

      existing.totalHours += shift.scheduledHours;
      existing.shifts.push(shift);
      assistentMap.set(shift.assistentId, existing);
    }
  });

  const beslut = mockBeslut.find(b => b.brukareId === template.brukareId);
  if (!beslut) {
    throw new Error(`Beslut not found for brukare ${template.brukareId}`);
  }

  const totalWeeklyHours = beslut.timmarPerVecka;
  const allocations: AssistentAllocation[] = [];

  assistentMap.forEach((data, assistentId) => {
    const assistent = mockAssistents.find(a => a.assistentId === assistentId);
    if (!assistent) return;

    const plannedPercentage = 50; // Could be from a separate allocation table
    const actualPercentage = (data.totalHours / totalWeeklyHours) * 100;
    const overtimeHours = Math.max(0, actualPercentage - plannedPercentage) * totalWeeklyHours / 100;

    // Mock: some assistents work for other clients
    const otherClientHours = assistentId === 'assistant-004' ? 15 : 0;

    let status: 'ok' | 'overtime' | 'other_client' = 'ok';
    if (actualPercentage > plannedPercentage + 5) status = 'overtime';
    if (otherClientHours > 0) status = 'other_client';

    allocations.push({
      assistentId,
      assistentNamn: assistent.fullName,
      plannedPercentage: Math.round(plannedPercentage * 10) / 10,
      actualPercentage: Math.round(actualPercentage * 10) / 10,
      overtimeHours: Math.round(overtimeHours * 10) / 10,
      otherClientHours,
      totalHours: Math.round(data.totalHours * 10) / 10,
      status,
    });
  });

  return allocations.sort((a, b) => b.actualPercentage - a.actualPercentage);
};

// Pre-calculated metrics for the mock template
export const mockUtilizationMetrics: UtilizationMetrics[] = mockGrundschemaTemplates.map(
  template => calculateUtilizationMetrics(template)
);

export const mockAssistentAllocations: Record<string, AssistentAllocation[]> = {};
mockGrundschemaTemplates.forEach(template => {
  mockAssistentAllocations[template.templateId] = calculateAssistentAllocations(template);
});
