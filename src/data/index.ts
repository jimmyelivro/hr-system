// Export all mock data
export * from './mockBrukare';
export * from './mockAssistents';
export * from './mockBeslut';
export * from './mockShifts';
export * from './mockRateTables';
export * from './mockBudget';

// Mock users for audit logs
import type { User } from '../types';

export const mockUsers: User[] = [
  {
    userId: 'user-001',
    fullName: 'Maria Nilsson',
    email: 'maria.nilsson@assistanskompaniet.se',
    role: 'coordinator',
  },
  {
    userId: 'user-002',
    fullName: 'Karin Svensson',
    email: 'karin.svensson@assistanskompaniet.se',
    role: 'admin',
  },
  {
    userId: 'user-003',
    fullName: 'Per Johansson',
    email: 'per.johansson@assistanskompaniet.se',
    role: 'viewer',
  },
];
