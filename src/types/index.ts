// Core entity types based on specs 001-007

export type ShiftType = 'aktiv' | 'väntetid' | 'beredskapstid';
export type ShiftStatus = 'draft' | 'published' | 'confirmed';
export type CoverageStatus = 'sufficient' | 'warning' | 'critical' | 'overbooked';
export type BeslutStatus = 'active' | 'expired' | 'upcoming';
export type BudgetStatus = 'green' | 'yellow' | 'orange' | 'red';
export type Kollektivavtal = 'Kommunal-Vårdföretagarna' | 'Fremia' | 'SKR/Sobona';
export type RateTableStatus = 'scheduled' | 'active' | 'historical';
export type DocumentType = 'fk_beslut' | 'medical_certificate' | 'other';
export type CompetencyType = 'medical_delegation' | 'lift_training' | 'first_aid' | 'custom';
export type AssistentStatus = 'active' | 'on_leave' | 'terminated';
export type SettingSource = 'organization' | 'brukare' | 'custom';
export type ComplianceRuleType = 'rest_period' | 'max_consecutive_days' | 'overtime_threshold';
export type ComplianceSeverity = 'warning' | 'critical';

// Brukare (Service User)
export interface Brukare {
  brukareId: string;
  fornamn: string;
  efternamn: string;
  personnummer: string; // Encrypted in real implementation
  preferredName?: string;
  coverageType: '24_7' | 'daytime_only';
  address: string;
  postalCode: string;
  city: string;
  phone: string;
  email: string;
  emergencyContactName: string;
  emergencyContactPhone: string;
  status: 'active' | 'inactive';
  createdAt: Date;
}

// LSS Beslut (FK Decision)
export interface LSSBeslut {
  beslutId: string;
  beslutsnummer: string;
  brukareId: string;
  giltigFran: Date;
  giltigTill: Date;
  timmarPerVecka: number;
  aktivTidHours?: number;
  vantetidHours?: number;
  beredskapstidHours?: number;
  requires24_7Coverage: boolean;
  status: BeslutStatus;
  periodStart: Date; // 6-month period start
  periodEnd: Date; // 6-month period end (184 days)
  totalDays: number;
  daysRemaining: number;
  version: number;
  parentVersionId?: string;
  createdAt: Date;
  createdBy: string;
}

// Beslut Audit Log
export interface BeslutAuditLog {
  auditId: string;
  beslutId: string;
  userId: string;
  userName: string;
  action: 'created' | 'updated' | 'deleted';
  oldValues: Partial<LSSBeslut>;
  newValues: Partial<LSSBeslut>;
  timestamp: Date;
}

// Shift
export interface Shift {
  shiftId: string;
  brukareId: string;
  assistentId: string | null;
  shiftType: ShiftType;
  startTime: Date;
  endTime: Date;
  scheduledHours: number;
  status: ShiftStatus;
  coverageStatus?: CoverageStatus;
  competencyMismatch?: boolean;
  doubleBookingWarning?: boolean;
  createdAt: Date;
  createdBy: string;
  publishedAt?: Date;
  publishedBy?: string;
}

// Coverage Information
export interface CoverageInfo {
  brukareId: string;
  weekStart: Date;
  weekEnd: Date;
  approvedHours: number;
  scheduledHours: number;
  percentage: number;
  status: CoverageStatus;
  gaps: { date: Date; hours: number }[];
}

// Budget Projection
export interface BudgetProjection {
  brukareId: string;
  brukareNamn: string;
  currentPeriodStart: Date;
  currentPeriodEnd: Date;
  totalPeriodHours: number; // From beslut
  scheduledHours: number;
  convertedHours: number; // After applying conversion rates
  usagePercentage: number;
  status: BudgetStatus;
  overageHours: number;
  daysRemaining: number;
  shiftTypeBreakdown: ShiftTypeBreakdown;
  monthlyBreakdown: MonthlyBreakdown[];
}

export interface ShiftTypeBreakdown {
  aktiv: { scheduled: number; converted: number };
  väntetid: { scheduled: number; converted: number }; // × 0.25
  beredskapstid: { scheduled: number; converted: number }; // × 0.143
}

export interface MonthlyBreakdown {
  monthName: string;
  scheduledHours: number;
  convertedHours: number;
  monthlyAllocation: number;
  monthUsagePercentage: number;
}

// Simulation Result
export interface SimulationResult {
  brukareId: string;
  projectionEndDate: Date;
  currentUsageHours: number;
  projectedAdditionalHours: number;
  projectedTotalUsage: number;
  projectedUsagePercentage: number;
  willExceedBudget: boolean;
}

// Kollektivavtal Rate Table
export interface KollektivavtalRateTable {
  rateTableId: string;
  kollektivavtal: Kollektivavtal;
  name: string;
  baseHourlyRate: number;
  // OB-tillägg percentages
  kvallsObPercent: number; // Kväll (18:00-22:00 weekdays)
  nattObPercent: number; // Natt (22:00-07:00)
  helgObPercent: number; // Helg (Saturday/Sunday/holidays)
  // Jour multipliers
  vantetidMultiplier: number; // Väntetid conversion
  beredskapstidMultiplier: number; // Beredskapstid conversion
  effectiveFrom: Date;
  effectiveTo: Date | null;
  status: RateTableStatus;
  version: number;
  parentVersionId?: string;
  isArchived: boolean;
  createdAt: Date;
  createdBy: string;
  // Compliance rules
  complianceRules: ComplianceRule[];
}

export interface ComplianceRule {
  ruleId: string;
  kollektivavtal: Kollektivavtal;
  ruleType: ComplianceRuleType;
  threshold: number;
  severity: ComplianceSeverity;
  isBlocking: boolean;
  description: string;
}

export interface ComplianceViolation {
  violationId: string;
  scheduleShiftId: string;
  assistentId: string;
  ruleViolated: string;
  requiredValue: number;
  actualValue: number;
  severity: ComplianceSeverity;
  overrideUserId?: string;
  overrideReason?: string;
  timestamp: Date;
}

// Rate Table Audit Log
export interface RateTableAuditLog {
  auditId: string;
  rateTableId: string;
  timestamp: Date;
  userId: string;
  userName: string;
  changeType: 'created' | 'updated' | 'activated' | 'deactivated' | 'archived';
  fieldName?: string;
  oldValue?: string;
  newValue?: string;
}

// Assistent (Assistant)
export interface Assistent {
  assistentId: string;
  fullName: string;
  personnummer: string; // Masked in lists
  phone: string;
  email: string;
  employmentStartDate: Date;
  employmentEndDate?: Date;
  kollektivavtal: Kollektivavtal;
  kollektivavtalEffectiveDate: Date;
  status: AssistentStatus;
  notificationPreferences: NotificationPreferences;
  createdAt: Date;
}

export interface NotificationPreferences {
  shiftReminderTiming: '15min' | '1hour' | '4hours' | 'off';
  scheduleChangeMethod: 'push' | 'email' | 'sms';
  emergencyContactMethod: 'push' | 'sms';
  lastDeliveryAttempt?: Date;
  consecutiveFailures: number;
}

// Assistent Competency
export interface AssistentCompetency {
  competencyId: string;
  assistentId: string;
  competencyType: CompetencyType;
  competencyName: string;
  certificateNumber?: string;
  issuedDate: Date;
  expiryDate: Date;
  issuingOrganization: string;
  status: 'valid' | 'expiring_soon' | 'expired';
  daysUntilExpiry: number;
}

// Settings Inheritance
export interface SettingsInheritance {
  settingKey: string;
  currentValue: string;
  source: SettingSource;
  inheritedValue?: string;
  canReset: boolean;
}

// Genomförandeplan
export interface Genomforeplan {
  genomforeplanId: string;
  brukareId: string;
  requiredCompetencies: string[]; // Array of competency names
  specialNeeds: string; // Rich text
  updatedAt: Date;
  updatedBy: string;
}

// Brukare Document
export interface BrukareDocument {
  documentId: string;
  brukareId: string;
  filename: string;
  filePath: string;
  documentType: DocumentType;
  fileSize: number;
  uploadedAt: Date;
  uploadedBy: string;
}

// Brukare Note
export interface BrukareNote {
  noteId: string;
  brukareId: string;
  content: string; // Rich text
  createdAt: Date;
  createdBy: string;
  updatedAt?: Date;
}

// Organization Settings
export interface OrganizationSettings {
  organizationId: string;
  organizationName: string;
  activeKollektivavtalIds: string[];
  defaultKollektivavtalId: string;
}

// User (for audit logs)
export interface User {
  userId: string;
  fullName: string;
  email: string;
  role: 'coordinator' | 'admin' | 'viewer';
}

// Grundschema (Schedule Template)
export interface GrundschemaTemplate {
  templateId: string;
  brukareId: string;
  name: string;
  weekCount: 1 | 2 | 3 | 4;
  shifts: TemplateShift[];
  createdAt: Date;
  updatedAt: Date;
  updatedBy: string;
}

export interface TemplateShift {
  shiftId: string;
  dayOfWeek: 0 | 1 | 2 | 3 | 4 | 5 | 6; // Monday = 0
  weekNumber: 0 | 1 | 2 | 3; // For multi-week schedules
  startTime: string; // "08:00"
  endTime: string; // "16:00"
  shiftType: ShiftType;
  scheduledHours: number;
  assistentId?: string; // Optional pre-assignment
}

export interface UtilizationMetrics {
  brukareId: string;
  brukareNamn: string;
  budgetHours: number; // From beslut × weekCount
  scheduledHours: number; // Total from template shifts
  convertedHours: number; // After applying conversion rates
  utilizationRate: number; // Percentage (0-100+)
  remainingHours: number; // Can be negative
  status: BudgetStatus; // 'green' | 'yellow' | 'orange' | 'red'
  shiftTypeBreakdown: ShiftTypeBreakdown;
  sixMonthProjection: SixMonthProjection;
}

export interface SixMonthProjection {
  projectedHours: number;
  budgetHours: number;
  projectionPercentage: number;
  monthlyData: {
    month: string;
    projectedHours: number;
    budgetHours: number;
  }[];
}

export interface AssistentAllocation {
  assistentId: string;
  assistentNamn: string;
  plannedPercentage: number; // Allocated from grundschema
  actualPercentage: number; // Calculated from actual template
  overtimeHours: number; // Hours exceeding allocation
  otherClientHours: number; // Hours for other brukare
  totalHours: number;
  status: 'ok' | 'overtime' | 'other_client';
}
