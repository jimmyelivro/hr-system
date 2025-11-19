import type {
  BudgetProjection,
  SimulationResult,
} from '../types';
import { mockBeslut } from './mockBeslut';

// Helper to calculate days remaining in period
const getDaysRemaining = (periodEnd: Date): number => {
  const today = new Date();
  const diff = periodEnd.getTime() - today.getTime();
  return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
};

export const mockBudgetProjections: BudgetProjection[] = [
  // Anna Andersson - High usage, approaching 90%
  {
    brukareId: 'brukare-001',
    brukareNamn: 'Anna Andersson',
    currentPeriodStart: new Date('2024-07-15'),
    currentPeriodEnd: new Date('2025-01-15'), // 184 days from start
    totalPeriodHours: mockBeslut[0].timmarPerVecka * 26.3, // ~26.3 weeks in 184 days
    scheduledHours: 3200,
    convertedHours: 2920, // After applying conversion rates
    usagePercentage: 88.5,
    status: 'yellow',
    overageHours: 0,
    daysRemaining: getDaysRemaining(new Date('2025-01-15')),
    shiftTypeBreakdown: {
      aktiv: { scheduled: 2600, converted: 2600 },
      väntetid: { scheduled: 400, converted: 100 }, // 400 × 0.25 = 100
      beredskapstid: { scheduled: 200, converted: 28.6 }, // 200 × 0.143 = 28.6
    },
    monthlyBreakdown: [
      {
        monthName: 'Juli 2024',
        scheduledHours: 450,
        convertedHours: 410,
        monthlyAllocation: 460,
        monthUsagePercentage: 89.1,
      },
      {
        monthName: 'Augusti 2024',
        scheduledHours: 520,
        convertedHours: 475,
        monthlyAllocation: 460,
        monthUsagePercentage: 103.3,
      },
      {
        monthName: 'September 2024',
        scheduledHours: 480,
        convertedHours: 438,
        monthlyAllocation: 460,
        monthUsagePercentage: 95.2,
      },
      {
        monthName: 'Oktober 2024',
        scheduledHours: 510,
        convertedHours: 465,
        monthlyAllocation: 460,
        monthUsagePercentage: 101.1,
      },
      {
        monthName: 'November 2024',
        scheduledHours: 490,
        convertedHours: 447,
        monthlyAllocation: 460,
        monthUsagePercentage: 97.2,
      },
      {
        monthName: 'December 2024',
        scheduledHours: 520,
        convertedHours: 475,
        monthlyAllocation: 460,
        monthUsagePercentage: 103.3,
      },
      {
        monthName: 'Januari 2025',
        scheduledHours: 230, // Partial month
        convertedHours: 210,
        monthlyAllocation: 230,
        monthUsagePercentage: 91.3,
      },
    ],
  },
  // Erik Eriksson - Good usage around 75%
  {
    brukareId: 'brukare-002',
    brukareNamn: 'Erik Eriksson',
    currentPeriodStart: new Date('2024-08-01'),
    currentPeriodEnd: new Date('2025-02-01'),
    totalPeriodHours: mockBeslut[1].timmarPerVecka * 26.3,
    scheduledHours: 2950,
    convertedHours: 2480,
    usagePercentage: 74.6,
    status: 'green',
    overageHours: 0,
    daysRemaining: getDaysRemaining(new Date('2025-02-01')),
    shiftTypeBreakdown: {
      aktiv: { scheduled: 2400, converted: 2400 },
      väntetid: { scheduled: 350, converted: 87.5 },
      beredskapstid: { scheduled: 200, converted: 28.6 },
    },
    monthlyBreakdown: [
      {
        monthName: 'Augusti 2024',
        scheduledHours: 420,
        convertedHours: 365,
        monthlyAllocation: 460,
        monthUsagePercentage: 79.3,
      },
      {
        monthName: 'September 2024',
        scheduledHours: 445,
        convertedHours: 385,
        monthlyAllocation: 460,
        monthUsagePercentage: 83.7,
      },
      {
        monthName: 'Oktober 2024',
        scheduledHours: 470,
        convertedHours: 405,
        monthlyAllocation: 460,
        monthUsagePercentage: 88.0,
      },
      {
        monthName: 'November 2024',
        scheduledHours: 455,
        convertedHours: 395,
        monthlyAllocation: 460,
        monthUsagePercentage: 85.9,
      },
      {
        monthName: 'December 2024',
        scheduledHours: 480,
        convertedHours: 415,
        monthlyAllocation: 460,
        monthUsagePercentage: 90.2,
      },
      {
        monthName: 'Januari 2025',
        scheduledHours: 490,
        convertedHours: 425,
        monthlyAllocation: 460,
        monthUsagePercentage: 92.4,
      },
      {
        monthName: 'Februari 2025',
        scheduledHours: 190,
        convertedHours: 90,
        monthlyAllocation: 200,
        monthUsagePercentage: 45.0,
      },
    ],
  },
  // Sofia Svensson - Good usage, daytime only
  {
    brukareId: 'brukare-003',
    brukareNamn: 'Sofia Svensson',
    currentPeriodStart: new Date('2024-05-10'),
    currentPeriodEnd: new Date('2024-11-09'),
    totalPeriodHours: mockBeslut[2].timmarPerVecka * 26.3,
    scheduledHours: 1450,
    convertedHours: 1385,
    usagePercentage: 65.9,
    status: 'green',
    overageHours: 0,
    daysRemaining: getDaysRemaining(new Date('2024-11-09')),
    shiftTypeBreakdown: {
      aktiv: { scheduled: 1350, converted: 1350 },
      väntetid: { scheduled: 100, converted: 25 },
      beredskapstid: { scheduled: 0, converted: 0 },
    },
    monthlyBreakdown: [
      {
        monthName: 'Maj 2024',
        scheduledHours: 220,
        convertedHours: 210,
        monthlyAllocation: 350,
        monthUsagePercentage: 60.0,
      },
      {
        monthName: 'Juni 2024',
        scheduledHours: 295,
        convertedHours: 285,
        monthlyAllocation: 350,
        monthUsagePercentage: 81.4,
      },
      {
        monthName: 'Juli 2024',
        scheduledHours: 230,
        convertedHours: 220,
        monthlyAllocation: 350,
        monthUsagePercentage: 62.9,
      },
      {
        monthName: 'Augusti 2024',
        scheduledHours: 260,
        convertedHours: 250,
        monthlyAllocation: 350,
        monthUsagePercentage: 71.4,
      },
      {
        monthName: 'September 2024',
        scheduledHours: 270,
        convertedHours: 260,
        monthlyAllocation: 350,
        monthUsagePercentage: 74.3,
      },
      {
        monthName: 'Oktober 2024',
        scheduledHours: 175,
        convertedHours: 160,
        monthlyAllocation: 350,
        monthUsagePercentage: 45.7,
      },
    ],
  },
  // Johan Johansson - CRITICAL - Over budget!
  {
    brukareId: 'brukare-004',
    brukareNamn: 'Johan Johansson',
    currentPeriodStart: new Date('2024-03-20'),
    currentPeriodEnd: new Date('2024-09-19'),
    totalPeriodHours: mockBeslut[3].timmarPerVecka * 26.3,
    scheduledHours: 3750,
    convertedHours: 3520,
    usagePercentage: 106.3,
    status: 'red',
    overageHours: 208, // Over budget
    daysRemaining: 0, // Period has ended
    shiftTypeBreakdown: {
      aktiv: { scheduled: 3100, converted: 3100 },
      väntetid: { scheduled: 450, converted: 112.5 },
      beredskapstid: { scheduled: 200, converted: 28.6 },
    },
    monthlyBreakdown: [
      {
        monthName: 'Mars 2024',
        scheduledHours: 180,
        convertedHours: 165,
        monthlyAllocation: 200,
        monthUsagePercentage: 82.5,
      },
      {
        monthName: 'April 2024',
        scheduledHours: 640,
        convertedHours: 600,
        monthlyAllocation: 730,
        monthUsagePercentage: 82.2,
      },
      {
        monthName: 'Maj 2024',
        scheduledHours: 690,
        convertedHours: 650,
        monthlyAllocation: 730,
        monthUsagePercentage: 89.0,
      },
      {
        monthName: 'Juni 2024',
        scheduledHours: 720,
        convertedHours: 685,
        monthlyAllocation: 730,
        monthUsagePercentage: 93.8,
      },
      {
        monthName: 'Juli 2024',
        scheduledHours: 750,
        convertedHours: 710,
        monthlyAllocation: 730,
        monthUsagePercentage: 97.3,
      },
      {
        monthName: 'Augusti 2024',
        scheduledHours: 770,
        convertedHours: 730,
        monthlyAllocation: 730,
        monthUsagePercentage: 100.0,
      },
      {
        monthName: 'September 2024',
        scheduledHours: 340,
        convertedHours: 320,
        monthlyAllocation: 280,
        monthUsagePercentage: 114.3,
      },
    ],
  },
  // Lisa Larsson - Approaching critical (92%)
  {
    brukareId: 'brukare-005',
    brukareNamn: 'Lisa Larsson',
    currentPeriodStart: new Date('2024-09-15'),
    currentPeriodEnd: new Date('2025-03-14'),
    totalPeriodHours: mockBeslut[4].timmarPerVecka * 26.3,
    scheduledHours: 900,
    convertedHours: 810,
    usagePercentage: 92.1,
    status: 'orange',
    overageHours: 0,
    daysRemaining: getDaysRemaining(new Date('2025-03-14')),
    shiftTypeBreakdown: {
      aktiv: { scheduled: 650, converted: 650 },
      väntetid: { scheduled: 200, converted: 50 },
      beredskapstid: { scheduled: 50, converted: 7.15 },
    },
    monthlyBreakdown: [
      {
        monthName: 'September 2024',
        scheduledHours: 200,
        convertedHours: 180,
        monthlyAllocation: 230,
        monthUsagePercentage: 78.3,
      },
      {
        monthName: 'Oktober 2024',
        scheduledHours: 480,
        convertedHours: 430,
        monthlyAllocation: 460,
        monthUsagePercentage: 93.5,
      },
      {
        monthName: 'November 2024',
        scheduledHours: 220,
        convertedHours: 200,
        monthlyAllocation: 460,
        monthUsagePercentage: 43.5,
      },
    ],
  },
];

// Simulation results for what-if scenarios
export const mockSimulationResults: SimulationResult[] = [
  {
    brukareId: 'brukare-001',
    projectionEndDate: new Date('2024-12-31'),
    currentUsageHours: 2920,
    projectedAdditionalHours: 680,
    projectedTotalUsage: 3600,
    projectedUsagePercentage: 95.2,
    willExceedBudget: false,
  },
  {
    brukareId: 'brukare-005',
    projectionEndDate: new Date('2024-12-31'),
    currentUsageHours: 810,
    projectedAdditionalHours: 920,
    projectedTotalUsage: 1730,
    projectedUsagePercentage: 104.8,
    willExceedBudget: true,
  },
];
