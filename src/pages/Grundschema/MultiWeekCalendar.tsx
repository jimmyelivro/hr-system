import { Card } from '../../components/data/Card';
import { Badge } from '../../components/feedback/Badge';
import { Clock, User, AlertCircle } from 'lucide-react';
import type { TemplateShift, ShiftType, Assistent } from '../../types';
import { mockAssistents } from '../../data/mockAssistents';

interface MultiWeekCalendarProps {
  shifts: TemplateShift[];
  weekCount: 1 | 2 | 3 | 4;
  onShiftClick?: (shift: TemplateShift) => void;
}

export const MultiWeekCalendar = ({ shifts, weekCount, onShiftClick }: MultiWeekCalendarProps) => {
  const dayNames = ['Måndag', 'Tisdag', 'Onsdag', 'Torsdag', 'Fredag', 'Lördag', 'Söndag'];

  // Get shifts for a specific day of week and week number
  const getShiftsForDay = (dayOfWeek: number, weekNumber: number): TemplateShift[] => {
    return shifts
      .filter(shift => shift.dayOfWeek === dayOfWeek && shift.weekNumber === weekNumber)
      .sort((a, b) => a.startTime.localeCompare(b.startTime));
  };

  const getShiftTypeBadge = (type: ShiftType) => {
    switch (type) {
      case 'aktiv':
        return <Badge variant="success" size="sm">Aktiv</Badge>;
      case 'väntetid':
        return <Badge variant="warning" size="sm">Väntetid</Badge>;
      case 'beredskapstid':
        return <Badge variant="info" size="sm">Beredskap</Badge>;
    }
  };

  const getAssistent = (assistentId?: string): Assistent | null => {
    if (!assistentId) return null;
    return mockAssistents.find(a => a.assistentId === assistentId) || null;
  };

  // Generate weeks array based on weekCount
  const weeks = Array.from({ length: weekCount }, (_, i) => i);

  return (
    <div className="space-y-6">
      {weeks.map((weekNumber) => (
        <Card key={weekNumber}>
          {/* Week Header */}
          {weekCount > 1 && (
            <div className="mb-4 pb-3 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">
                Vecka {weekNumber + 1}
              </h3>
            </div>
          )}

          <div className="overflow-x-auto">
            <div className="grid grid-cols-7 min-w-[900px]">
              {/* Day Headers */}
              {dayNames.map((dayName, dayIndex) => (
                <div
                  key={`${weekNumber}-${dayIndex}-header`}
                  className="p-4 border-b-2 border-gray-200"
                >
                  <div className="text-center">
                    <p className="text-sm font-medium text-gray-700">
                      {dayName}
                    </p>
                  </div>
                </div>
              ))}

              {/* Day Cells with Shifts */}
              {dayNames.map((_, dayIndex) => {
                const dayShifts = getShiftsForDay(dayIndex, weekNumber);

                return (
                  <div
                    key={`${weekNumber}-${dayIndex}-shifts`}
                    className="p-2 border-r border-gray-200 min-h-[200px] bg-gray-50/50"
                  >
                    <div className="space-y-2">
                      {dayShifts.map((shift) => {
                        const assistent = getAssistent(shift.assistentId);

                        return (
                          <div
                            key={shift.shiftId}
                            onClick={() => onShiftClick?.(shift)}
                            className={`p-3 rounded-lg border-l-4 cursor-pointer hover:shadow-md transition-shadow ${
                              shift.shiftType === 'aktiv'
                                ? 'bg-success-50 border-success-500'
                                : shift.shiftType === 'väntetid'
                                ? 'bg-warning-50 border-warning-500'
                                : 'bg-info-50 border-info-500'
                            } ${!shift.assistentId ? 'ring-2 ring-danger-200' : ''}`}
                          >
                            {/* Time */}
                            <div className="flex items-center gap-1 mb-2">
                              <Clock className="w-3 h-3 text-gray-500" />
                              <span className="text-xs font-medium text-gray-700">
                                {shift.startTime} - {shift.endTime}
                              </span>
                            </div>

                            {/* Hours */}
                            <p className="text-sm font-semibold text-gray-900 mb-1">
                              {shift.scheduledHours}h
                            </p>

                            {/* Assistent or Unassigned */}
                            {assistent ? (
                              <div className="flex items-center gap-1 mb-2">
                                <User className="w-3 h-3 text-gray-500" />
                                <span className="text-xs text-gray-600 truncate">
                                  {assistent.fullName}
                                </span>
                              </div>
                            ) : (
                              <div className="flex items-center gap-1 mb-2 text-danger-600">
                                <AlertCircle className="w-3 h-3" />
                                <span className="text-xs font-medium">Ej tilldelad</span>
                              </div>
                            )}

                            {/* Shift Type */}
                            <div className="flex flex-wrap gap-1">
                              {getShiftTypeBadge(shift.shiftType)}
                            </div>
                          </div>
                        );
                      })}

                      {dayShifts.length === 0 && (
                        <div className="text-center py-8 text-gray-400">
                          <p className="text-xs">Inga pass</p>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </Card>
      ))}

      {/* Legend */}
      <Card>
        <h4 className="text-sm font-medium text-gray-700 mb-3">Förklaring</h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-8 bg-success-500 rounded"></div>
            <span className="text-sm text-gray-600">Aktiv tid</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-8 bg-warning-500 rounded"></div>
            <span className="text-sm text-gray-600">Väntetid</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-8 bg-info-500 rounded"></div>
            <span className="text-sm text-gray-600">Beredskapstid</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-white border-2 border-danger-200 rounded"></div>
            <span className="text-sm text-gray-600">Ej tilldelad</span>
          </div>
        </div>
      </Card>
    </div>
  );
};
