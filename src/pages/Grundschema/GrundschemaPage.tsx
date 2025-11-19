import { useState } from 'react';
import { PageHeader } from '../../components/layout/PageHeader';
import { Card } from '../../components/data/Card';
import { Select } from '../../components/forms/Select';
import { Button } from '../../components/forms/Button';
import { CalendarRange, Plus } from 'lucide-react';
import { mockBrukare } from '../../data/mockBrukare';
import { mockAssistents } from '../../data/mockAssistents';
import { mockGrundschemaTemplates, calculateUtilizationMetrics, calculateAssistentAllocations } from '../../data/mockGrundschema';
import { MultiWeekCalendar } from './MultiWeekCalendar';
import { AssistentDetailModal } from './AssistentDetailModal';
import type { AssistentAllocation } from '../../types';

export const GrundschemaPage = () => {
  const [selectedBrukareId, setSelectedBrukareId] = useState<string>(mockBrukare[0]?.brukareId || '');
  const [weekCount, setWeekCount] = useState<1 | 2 | 3 | 4>(1);
  const [selectedAllocation, setSelectedAllocation] = useState<AssistentAllocation | null>(null);

  // Get current template or use first available
  const currentTemplate = mockGrundschemaTemplates.find(
    t => t.brukareId === selectedBrukareId && t.weekCount === weekCount
  ) || mockGrundschemaTemplates[0];

  const utilizationMetrics = currentTemplate
    ? calculateUtilizationMetrics(currentTemplate)
    : null;

  const assistentAllocations = currentTemplate
    ? calculateAssistentAllocations(currentTemplate)
    : [];

  // Options for brukare selector
  const brukareOptions = mockBrukare
    .filter(b => b.status === 'active')
    .map(b => ({
      value: b.brukareId,
      label: `${b.fornamn} ${b.efternamn}`,
    }));

  const weekCounts: (1 | 2 | 3 | 4)[] = [1, 2, 3, 4];

  return (
    <div>
      <PageHeader
        title="Grundschema"
        description="Skapa och hantera återkommande schemamallar"
        icon={CalendarRange}
        actions={
          <Button icon={Plus} size="sm">
            Nytt grundschema
          </Button>
        }
      />

      <div className="p-8 space-y-6">
        {/* Controls Card */}
        <Card>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Brukare Selector */}
              <div>
                <Select
                  label="Välj brukare"
                  value={selectedBrukareId}
                  onChange={(e) => setSelectedBrukareId(e.target.value)}
                  options={brukareOptions}
                />
              </div>

              {/* Week Count Toggle */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Antal veckor
                </label>
                <div className="flex gap-2">
                  {weekCounts.map((count) => (
                    <button
                      key={count}
                      onClick={() => setWeekCount(count)}
                      className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                        weekCount === count
                          ? 'bg-primary-100 text-primary-700 border-2 border-primary-500'
                          : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                      }`}
                    >
                      {count} {count === 1 ? 'vecka' : 'veckor'}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Grundschema Calendar - Full Width */}
        {currentTemplate && (
          <MultiWeekCalendar
            shifts={currentTemplate.shifts}
            weekCount={weekCount}
            onShiftClick={(shift) => {
              console.log('Shift clicked:', shift);
              // TODO: Open shift detail modal or edit view
            }}
          />
        )}

        {/* Bottom Grid - Metrics & Assistants */}
        {utilizationMetrics && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left Column - 6 mån prognos */}
            <Card>
              <h3 className="text-base font-semibold text-gray-900 mb-4">6 mån prognos</h3>

              {/* Beläggningsgrad */}
              <div className="mb-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-700">Beläggningsgrad</span>
                  <span className={`text-lg font-bold ${
                    utilizationMetrics.remainingHours >= 0 ? 'text-success-600' : 'text-danger-600'
                  }`}>
                    {utilizationMetrics.remainingHours >= 0 ? '' : '-'}{Math.abs(utilizationMetrics.remainingHours)}h
                  </span>
                </div>
                <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all ${
                      utilizationMetrics.status === 'green' ? 'bg-success-500' :
                      utilizationMetrics.status === 'yellow' ? 'bg-warning-500' :
                      utilizationMetrics.status === 'orange' ? 'bg-orange-500' :
                      'bg-danger-500'
                    }`}
                    style={{ width: `${Math.min(utilizationMetrics.utilizationRate, 100)}%` }}
                  />
                </div>
              </div>

              {/* Projection Hours */}
              <div className="text-3xl font-bold text-gray-900 mb-4">
                {utilizationMetrics.sixMonthProjection.projectedHours}/{utilizationMetrics.sixMonthProjection.budgetHours}h
              </div>

              {/* Breakdown */}
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">{utilizationMetrics.shiftTypeBreakdown.aktiv.scheduled}h aktiv</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">
                    {utilizationMetrics.shiftTypeBreakdown.väntetid.scheduled + utilizationMetrics.shiftTypeBreakdown.beredskapstid.scheduled}h jour
                  </span>
                </div>
              </div>
            </Card>

            {/* Right Column - Assistants */}
            <div className="space-y-3">
              {assistentAllocations.map((allocation) => (
                <div
                  key={allocation.assistentId}
                  onClick={() => setSelectedAllocation(allocation)}
                  className="border border-gray-200 rounded-lg p-4 hover:border-primary-300 cursor-pointer transition-colors"
                >
                  <div className="flex justify-between items-center mb-3">
                    <div>
                      <span className="font-semibold text-gray-900">{allocation.assistentNamn.split(' ')[0]}</span>
                      <span className="text-gray-600 ml-1">({allocation.plannedPercentage}%)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`text-lg font-bold ${
                        allocation.status === 'overtime' ? 'text-orange-500' :
                        allocation.status === 'other_client' ? 'text-danger-500' :
                        'text-success-500'
                      }`}>
                        {allocation.actualPercentage}%
                      </span>
                      {allocation.overtimeHours > 0 && (
                        <span className="text-xs text-orange-600">
                          ({Math.round(allocation.overtimeHours)}h övertid)
                        </span>
                      )}
                      {allocation.otherClientHours > 0 && (
                        <span className="text-xs text-danger-600">
                          (annan kund)
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}

              {assistentAllocations.length === 0 && (
                <div className="text-center text-gray-500 py-8 border-2 border-dashed border-gray-200 rounded-lg">
                  Inga assistenter tilldelade än
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Assistent Detail Modal */}
      {selectedAllocation && currentTemplate && (
        <AssistentDetailModal
          assistent={mockAssistents.find(a => a.assistentId === selectedAllocation.assistentId)!}
          allocation={selectedAllocation}
          shifts={currentTemplate.shifts.filter(s => s.assistentId === selectedAllocation.assistentId)}
          onClose={() => setSelectedAllocation(null)}
        />
      )}
    </div>
  );
};
