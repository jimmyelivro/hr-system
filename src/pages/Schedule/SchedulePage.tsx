import { useState } from 'react';
import { PageHeader } from '../../components/layout/PageHeader';
import { Card } from '../../components/data/Card';
import { Badge } from '../../components/feedback/Badge';
import { Button } from '../../components/forms/Button';
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Plus,
  AlertTriangle,
  CheckCircle,
  Users,
} from 'lucide-react';
import { mockShifts, mockCoverageInfo, mockBrukare, mockAssistents } from '../../data';
import { WeeklyCalendar } from './WeeklyCalendar';
import type { CoverageStatus } from '../../types';

export const SchedulePage = () => {
  const [selectedBrukareId, setSelectedBrukareId] = useState<string | 'all'>('all');
  const [weekOffset, setWeekOffset] = useState(0);

  // Calculate week start and end dates
  const getWeekDates = (offset: number) => {
    const today = new Date();
    const currentDay = today.getDay();
    const monday = new Date(today);
    monday.setDate(today.getDate() - currentDay + (currentDay === 0 ? -6 : 1) + (offset * 7));
    monday.setHours(0, 0, 0, 0);

    const sunday = new Date(monday);
    sunday.setDate(monday.getDate() + 6);
    sunday.setHours(23, 59, 59, 999);

    return { start: monday, end: sunday };
  };

  const { start: weekStart, end: weekEnd } = getWeekDates(weekOffset);

  // Filter shifts for current week and selected brukare
  const filteredShifts = mockShifts.filter(shift => {
    const shiftDate = new Date(shift.startTime);
    const inWeek = shiftDate >= weekStart && shiftDate <= weekEnd;
    const matchesBrukare = selectedBrukareId === 'all' || shift.brukareId === selectedBrukareId;
    return inWeek && matchesBrukare;
  });

  // Get coverage info for current week
  const coverageData = selectedBrukareId === 'all'
    ? mockCoverageInfo
    : mockCoverageInfo.filter(c => c.brukareId === selectedBrukareId);

  // Calculate overall coverage status
  const overallCoverage = {
    total: coverageData.reduce((sum, c) => sum + c.scheduledHours, 0),
    approved: coverageData.reduce((sum, c) => sum + c.approvedHours, 0),
    unassigned: filteredShifts.filter(s => s.assistentId === null).length,
  };

  const getCoverageStatusBadge = (status: CoverageStatus) => {
    switch (status) {
      case 'sufficient':
        return <Badge variant="success">Tillräcklig</Badge>;
      case 'warning':
        return <Badge variant="warning">Varning</Badge>;
      case 'critical':
        return <Badge variant="danger">Kritisk</Badge>;
      case 'overbooked':
        return <Badge variant="info">Överbokad</Badge>;
    }
  };

  const formatWeekRange = () => {
    const start = weekStart.toLocaleDateString('sv-SE', { day: 'numeric', month: 'short' });
    const end = weekEnd.toLocaleDateString('sv-SE', { day: 'numeric', month: 'short', year: 'numeric' });
    return `${start} - ${end}`;
  };

  const isCurrentWeek = weekOffset === 0;

  return (
    <div>
      <PageHeader
        title="Schema"
        description="Hantera pass och schemaläggning"
        icon={CalendarDays}
        actions={
          <>
            <Button variant="primary" icon={Plus} size="sm">
              Nytt pass
            </Button>
          </>
        }
      />

      <div className="p-8">
        {/* Controls */}
        <div className="mb-6 flex flex-wrap gap-4 items-center justify-between">
          <div className="flex items-center gap-4">
            {/* Week Navigation */}
            <div className="flex items-center gap-2">
              <Button
                variant="secondary"
                size="sm"
                icon={ChevronLeft}
                onClick={() => setWeekOffset(weekOffset - 1)}
              />
              <div className="px-4 py-2 bg-white border border-gray-200 rounded-lg min-w-[200px] text-center">
                <p className="text-sm font-medium text-gray-900">{formatWeekRange()}</p>
                {isCurrentWeek && (
                  <p className="text-xs text-primary-600">Aktuell vecka</p>
                )}
              </div>
              <Button
                variant="secondary"
                size="sm"
                icon={ChevronRight}
                onClick={() => setWeekOffset(weekOffset + 1)}
              />
              {weekOffset !== 0 && (
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setWeekOffset(0)}
                >
                  Idag
                </Button>
              )}
            </div>

            {/* Brukare Filter */}
            <div>
              <select
                value={selectedBrukareId}
                onChange={(e) => setSelectedBrukareId(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="all">Alla brukare</option>
                {mockBrukare
                  .filter(b => b.status === 'active')
                  .map(brukare => (
                    <option key={brukare.brukareId} value={brukare.brukareId}>
                      {brukare.fornamn} {brukare.efternamn}
                    </option>
                  ))}
              </select>
            </div>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <Card>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-primary-100 rounded-lg">
                <CalendarDays className="w-6 h-6 text-primary-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Totalt pass</p>
                <p className="text-2xl font-bold text-gray-900">
                  {filteredShifts.length}
                </p>
              </div>
            </div>
          </Card>

          <Card>
            <div className="flex items-center gap-4">
              <div className={`p-3 rounded-lg ${
                overallCoverage.unassigned > 0 ? 'bg-warning-100' : 'bg-success-100'
              }`}>
                <Users className={`w-6 h-6 ${
                  overallCoverage.unassigned > 0 ? 'text-warning-600' : 'text-success-600'
                }`} />
              </div>
              <div>
                <p className="text-sm text-gray-500">Ej tilldelade</p>
                <p className="text-2xl font-bold text-gray-900">
                  {overallCoverage.unassigned}
                </p>
              </div>
            </div>
          </Card>

          <Card>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-info-100 rounded-lg">
                <CheckCircle className="w-6 h-6 text-info-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Täckning</p>
                <p className="text-2xl font-bold text-gray-900">
                  {overallCoverage.approved > 0
                    ? ((overallCoverage.total / overallCoverage.approved) * 100).toFixed(0)
                    : 0}%
                </p>
              </div>
            </div>
          </Card>
        </div>

        {/* Coverage Status Cards */}
        {selectedBrukareId === 'all' && coverageData.length > 0 && (
          <div className="mb-6">
            <h3 className="text-sm font-medium text-gray-700 mb-3">Täckningsstatus per brukare</h3>
            <div className="grid gap-3">
              {coverageData.map(coverage => {
                const brukare = mockBrukare.find(b => b.brukareId === coverage.brukareId);
                if (!brukare) return null;

                return (
                  <Card key={coverage.brukareId} padding="sm">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className={`p-2 rounded-lg ${
                          coverage.status === 'sufficient' ? 'bg-success-100' :
                          coverage.status === 'warning' ? 'bg-warning-100' :
                          coverage.status === 'critical' ? 'bg-danger-100' :
                          'bg-info-100'
                        }`}>
                          {coverage.status === 'sufficient' ? (
                            <CheckCircle className="w-5 h-5 text-success-600" />
                          ) : (
                            <AlertTriangle className={`w-5 h-5 ${
                              coverage.status === 'critical' ? 'text-danger-600' : 'text-warning-600'
                            }`} />
                          )}
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">
                            {brukare.fornamn} {brukare.efternamn}
                          </p>
                          <p className="text-sm text-gray-500">
                            {coverage.scheduledHours} / {coverage.approvedHours} timmar ({coverage.percentage.toFixed(1)}%)
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        {getCoverageStatusBadge(coverage.status)}
                        {coverage.gaps.length > 0 && (
                          <span className="text-sm text-gray-500">
                            {coverage.gaps.length} luckor
                          </span>
                        )}
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        )}

        {/* Weekly Calendar */}
        <WeeklyCalendar
          shifts={filteredShifts}
          weekStart={weekStart}
          weekEnd={weekEnd}
          brukare={mockBrukare}
          assistents={mockAssistents}
        />
      </div>
    </div>
  );
};
