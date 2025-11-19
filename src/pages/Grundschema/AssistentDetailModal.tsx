import { X } from 'lucide-react';
import { Badge } from '../../components/feedback/Badge';
import { Button } from '../../components/forms/Button';
import type { AssistentAllocation, TemplateShift, Assistent } from '../../types';

interface AssistentDetailModalProps {
  assistent: Assistent;
  allocation: AssistentAllocation;
  shifts: TemplateShift[];
  onClose: () => void;
}

export const AssistentDetailModal = ({
  assistent,
  allocation,
  shifts,
  onClose,
}: AssistentDetailModalProps) => {
  // Group shifts by shift type
  const shiftsByType = {
    aktiv: shifts.filter(s => s.shiftType === 'aktiv'),
    väntetid: shifts.filter(s => s.shiftType === 'väntetid'),
    beredskapstid: shifts.filter(s => s.shiftType === 'beredskapstid'),
  };

  // Calculate hours by shift type
  const hoursByType = {
    aktiv: shiftsByType.aktiv.reduce((sum, s) => sum + s.scheduledHours, 0),
    väntetid: shiftsByType.väntetid.reduce((sum, s) => sum + s.scheduledHours, 0),
    beredskapstid: shiftsByType.beredskapstid.reduce((sum, s) => sum + s.scheduledHours, 0),
  };

  const dayNames = ['Måndag', 'Tisdag', 'Onsdag', 'Torsdag', 'Fredag', 'Lördag', 'Söndag'];

  // Group shifts by day of week
  const shiftsByDay = dayNames.map((dayName, dayIndex) => ({
    dayName,
    shifts: shifts.filter(s => s.dayOfWeek === dayIndex),
    totalHours: shifts
      .filter(s => s.dayOfWeek === dayIndex)
      .reduce((sum, s) => sum + s.scheduledHours, 0),
  }));

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="flex min-h-full items-center justify-center p-4">
        <div className="relative bg-white rounded-lg shadow-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
          {/* Header */}
          <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-gray-900">
                {assistent.fullName}
              </h2>
              <p className="text-sm text-gray-600">
                {assistent.kollektivavtal}
              </p>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Content */}
          <div className="px-6 py-6 space-y-6">
            {/* Overview Stats */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Översikt</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="text-sm text-gray-600">Totala timmar</div>
                  <div className="text-2xl font-bold text-gray-900">
                    {allocation.totalHours}h
                  </div>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="text-sm text-gray-600">Planerat %</div>
                  <div className="text-2xl font-bold text-gray-900">
                    {allocation.plannedPercentage}%
                  </div>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="text-sm text-gray-600">Faktiskt %</div>
                  <div className={`text-2xl font-bold ${
                    allocation.status === 'overtime' ? 'text-orange-600' : 'text-gray-900'
                  }`}>
                    {allocation.actualPercentage}%
                  </div>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="text-sm text-gray-600">Antal pass</div>
                  <div className="text-2xl font-bold text-gray-900">
                    {shifts.length}
                  </div>
                </div>
              </div>

              {/* Status Badges */}
              <div className="mt-4 flex gap-2">
                {allocation.status === 'overtime' && allocation.overtimeHours > 0 && (
                  <Badge variant="warning">
                    {Math.round(allocation.overtimeHours)}h övertid
                  </Badge>
                )}
                {allocation.otherClientHours > 0 && (
                  <Badge variant="gray">
                    {allocation.otherClientHours}h annan kund
                  </Badge>
                )}
                {allocation.status === 'ok' && (
                  <Badge variant="success">
                    Inom planerad fördelning
                  </Badge>
                )}
              </div>
            </div>

            {/* Hours by Shift Type */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Fördelning per passtyp</h3>
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-success-50 p-4 rounded-lg border border-success-200">
                  <div className="text-sm font-medium text-success-900">Aktiv tid</div>
                  <div className="text-xl font-bold text-success-700">
                    {hoursByType.aktiv}h
                  </div>
                  <div className="text-xs text-success-600 mt-1">
                    {shiftsByType.aktiv.length} pass
                  </div>
                </div>
                <div className="bg-warning-50 p-4 rounded-lg border border-warning-200">
                  <div className="text-sm font-medium text-warning-900">Väntetid</div>
                  <div className="text-xl font-bold text-warning-700">
                    {hoursByType.väntetid}h
                  </div>
                  <div className="text-xs text-warning-600 mt-1">
                    {shiftsByType.väntetid.length} pass
                  </div>
                </div>
                <div className="bg-info-50 p-4 rounded-lg border border-info-200">
                  <div className="text-sm font-medium text-info-900">Beredskapstid</div>
                  <div className="text-xl font-bold text-info-700">
                    {hoursByType.beredskapstid}h
                  </div>
                  <div className="text-xs text-info-600 mt-1">
                    {shiftsByType.beredskapstid.length} pass
                  </div>
                </div>
              </div>
            </div>

            {/* Weekly Distribution */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Veckofördelning</h3>
              <div className="space-y-2">
                {shiftsByDay.map((day) => (
                  <div
                    key={day.dayName}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                  >
                    <div className="flex-1">
                      <span className="font-medium text-gray-900">{day.dayName}</span>
                      <span className="ml-3 text-sm text-gray-600">
                        {day.shifts.length} pass
                      </span>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-sm text-gray-600">
                        {day.totalHours}h
                      </div>
                      <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary-500"
                          style={{
                            width: `${(day.totalHours / allocation.totalHours) * 100}%`,
                          }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Shift Details */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Alla pass</h3>
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {shifts
                  .sort((a, b) => {
                    if (a.dayOfWeek !== b.dayOfWeek) return a.dayOfWeek - b.dayOfWeek;
                    return a.startTime.localeCompare(b.startTime);
                  })
                  .map((shift) => (
                    <div
                      key={shift.shiftId}
                      className={`p-3 rounded-lg border-l-4 ${
                        shift.shiftType === 'aktiv'
                          ? 'bg-success-50 border-success-500'
                          : shift.shiftType === 'väntetid'
                          ? 'bg-warning-50 border-warning-500'
                          : 'bg-info-50 border-info-500'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="font-medium text-gray-900">
                            {dayNames[shift.dayOfWeek]}
                          </span>
                          <span className="ml-3 text-sm text-gray-600">
                            {shift.startTime} - {shift.endTime}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium text-gray-700">
                            {shift.scheduledHours}h
                          </span>
                          <Badge
                            variant={
                              shift.shiftType === 'aktiv'
                                ? 'success'
                                : shift.shiftType === 'väntetid'
                                ? 'warning'
                                : 'info'
                            }
                            size="sm"
                          >
                            {shift.shiftType === 'aktiv'
                              ? 'Aktiv'
                              : shift.shiftType === 'väntetid'
                              ? 'Väntetid'
                              : 'Beredskap'}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="sticky bottom-0 bg-gray-50 border-t border-gray-200 px-6 py-4">
            <div className="flex justify-end">
              <Button variant="secondary" onClick={onClose}>
                Stäng
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
