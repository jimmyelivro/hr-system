import { Card } from '../../components/data/Card';
import { Badge } from '../../components/feedback/Badge';
import { Clock, User, AlertCircle } from 'lucide-react';
import type { Shift, Brukare, Assistent, ShiftType, ShiftStatus } from '../../types';

interface WeeklyCalendarProps {
  shifts: Shift[];
  weekStart: Date;
  weekEnd: Date;
  brukare: Brukare[];
  assistents: Assistent[];
}

export const WeeklyCalendar = ({ shifts, weekStart, brukare, assistents }: WeeklyCalendarProps) => {
  // Generate days of the week
  const days = Array.from({ length: 7 }, (_, i) => {
    const day = new Date(weekStart);
    day.setDate(weekStart.getDate() + i);
    return day;
  });

  const dayNames = ['Måndag', 'Tisdag', 'Onsdag', 'Torsdag', 'Fredag', 'Lördag', 'Söndag'];

  // Get shifts for a specific day
  const getShiftsForDay = (day: Date): Shift[] => {
    return shifts.filter(shift => {
      const shiftDate = new Date(shift.startTime);
      return (
        shiftDate.getFullYear() === day.getFullYear() &&
        shiftDate.getMonth() === day.getMonth() &&
        shiftDate.getDate() === day.getDate()
      );
    });
  };

  // Format time
  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('sv-SE', { hour: '2-digit', minute: '2-digit' });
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

  const getStatusBadge = (status: ShiftStatus) => {
    switch (status) {
      case 'published':
        return <Badge variant="success" size="sm">Publicerad</Badge>;
      case 'confirmed':
        return <Badge variant="info" size="sm">Bekräftad</Badge>;
      case 'draft':
        return <Badge variant="gray" size="sm">Utkast</Badge>;
    }
  };

  const isToday = (day: Date) => {
    const today = new Date();
    return (
      day.getFullYear() === today.getFullYear() &&
      day.getMonth() === today.getMonth() &&
      day.getDate() === today.getDate()
    );
  };

  return (
    <Card>
      <div className="overflow-x-auto">
        <div className="grid grid-cols-7 min-w-[900px]">
          {/* Day Headers */}
          {days.map((day, index) => (
            <div
              key={day.toISOString()}
              className={`p-4 border-b-2 ${
                isToday(day) ? 'border-primary-500 bg-primary-50' : 'border-gray-200'
              }`}
            >
              <div className="text-center">
                <p className={`text-sm font-medium ${
                  isToday(day) ? 'text-primary-700' : 'text-gray-700'
                }`}>
                  {dayNames[index]}
                </p>
                <p className={`text-2xl font-bold ${
                  isToday(day) ? 'text-primary-900' : 'text-gray-900'
                }`}>
                  {day.getDate()}
                </p>
                <p className="text-xs text-gray-500">
                  {day.toLocaleDateString('sv-SE', { month: 'short' })}
                </p>
              </div>
            </div>
          ))}

          {/* Day Cells with Shifts */}
          {days.map((day) => {
            const dayShifts = getShiftsForDay(day);
            const sortedShifts = dayShifts.sort((a, b) =>
              a.startTime.getTime() - b.startTime.getTime()
            );

            return (
              <div
                key={`${day.toISOString()}-shifts`}
                className={`p-2 border-r border-gray-200 min-h-[300px] ${
                  isToday(day) ? 'bg-primary-50/30' : ''
                }`}
              >
                <div className="space-y-2">
                  {sortedShifts.map((shift) => {
                    const shiftBrukare = brukare.find(b => b.brukareId === shift.brukareId);
                    const shiftAssistent = shift.assistentId
                      ? assistents.find(a => a.assistentId === shift.assistentId)
                      : null;

                    return (
                      <div
                        key={shift.shiftId}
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
                            {formatTime(shift.startTime)} - {formatTime(shift.endTime)}
                          </span>
                        </div>

                        {/* Brukare */}
                        {shiftBrukare && (
                          <p className="text-sm font-semibold text-gray-900 mb-1 truncate">
                            {shiftBrukare.fornamn} {shiftBrukare.efternamn.charAt(0)}.
                          </p>
                        )}

                        {/* Assistent or Unassigned */}
                        {shiftAssistent ? (
                          <div className="flex items-center gap-1 mb-2">
                            <User className="w-3 h-3 text-gray-500" />
                            <span className="text-xs text-gray-600 truncate">
                              {shiftAssistent.fullName}
                            </span>
                          </div>
                        ) : (
                          <div className="flex items-center gap-1 mb-2 text-danger-600">
                            <AlertCircle className="w-3 h-3" />
                            <span className="text-xs font-medium">Ej tilldelad</span>
                          </div>
                        )}

                        {/* Shift Type & Status */}
                        <div className="flex flex-wrap gap-1">
                          {getShiftTypeBadge(shift.shiftType)}
                          {shift.status === 'draft' && getStatusBadge(shift.status)}
                        </div>
                      </div>
                    );
                  })}

                  {sortedShifts.length === 0 && (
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

      {/* Legend */}
      <div className="mt-6 pt-6 border-t border-gray-200">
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
      </div>
    </Card>
  );
};
