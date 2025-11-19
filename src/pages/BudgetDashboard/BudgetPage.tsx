import { useState } from 'react';
import { PageHeader } from '../../components/layout/PageHeader';
import { Card } from '../../components/data/Card';
import { Badge } from '../../components/feedback/Badge';
import { Button } from '../../components/forms/Button';
import { GaugeChart } from '../../components/data/GaugeChart';
import { TrendingUp, ChevronDown, ChevronUp, Download, Calendar } from 'lucide-react';
import { mockBudgetProjections } from '../../data';
import type { BudgetProjection } from '../../types';

export const BudgetPage = () => {
  const [expandedCards, setExpandedCards] = useState<Set<string>>(new Set());
  const [filterStatus, setFilterStatus] = useState<'all' | 'green' | 'yellow' | 'orange' | 'red'>('all');

  const toggleExpanded = (brukareId: string) => {
    const newExpanded = new Set(expandedCards);
    if (newExpanded.has(brukareId)) {
      newExpanded.delete(brukareId);
    } else {
      newExpanded.add(brukareId);
    }
    setExpandedCards(newExpanded);
  };

  const filteredBudgets = filterStatus === 'all'
    ? mockBudgetProjections
    : mockBudgetProjections.filter(b => b.status === filterStatus);

  const getStatusBadge = (status: BudgetProjection['status']) => {
    const statusConfig = {
      green: { label: 'Bra', variant: 'success' as const },
      yellow: { label: 'Tillfredsställande', variant: 'warning' as const },
      orange: { label: 'Varning', variant: 'warning' as const },
      red: { label: 'Kritisk', variant: 'danger' as const },
    };
    const config = statusConfig[status];
    return <Badge variant={config.variant}>{config.label}</Badge>;
  };

  return (
    <div>
      <PageHeader
        title="Budgetprojektion"
        description="6-månaders budgetöversikt och simuleringar"
        icon={TrendingUp}
        actions={
          <>
            <Button variant="secondary" icon={Download} size="sm">
              Exportera CSV
            </Button>
          </>
        }
      />

      <div className="p-8">
        {/* Filter buttons */}
        <div className="mb-6 flex gap-2">
          <button
            onClick={() => setFilterStatus('all')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filterStatus === 'all'
                ? 'bg-primary-100 text-primary-700'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            Alla ({mockBudgetProjections.length})
          </button>
          <button
            onClick={() => setFilterStatus('green')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filterStatus === 'green'
                ? 'bg-success-100 text-success-700'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            Bra ({mockBudgetProjections.filter(b => b.status === 'green').length})
          </button>
          <button
            onClick={() => setFilterStatus('yellow')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filterStatus === 'yellow'
                ? 'bg-warning-100 text-warning-700'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            Tillfredsställande ({mockBudgetProjections.filter(b => b.status === 'yellow').length})
          </button>
          <button
            onClick={() => setFilterStatus('orange')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filterStatus === 'orange'
                ? 'bg-warning-100 text-warning-700'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            Varning ({mockBudgetProjections.filter(b => b.status === 'orange').length})
          </button>
          <button
            onClick={() => setFilterStatus('red')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filterStatus === 'red'
                ? 'bg-danger-100 text-danger-700'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            Kritisk ({mockBudgetProjections.filter(b => b.status === 'red').length})
          </button>
        </div>

        {/* Budget cards */}
        <div className="space-y-4">
          {filteredBudgets.map((budget) => {
            const isExpanded = expandedCards.has(budget.brukareId);

            return (
              <Card key={budget.brukareId} padding="none">
                <div className="p-6">
                  <div className="flex items-start gap-6">
                    {/* Gauge */}
                    <div className="flex-shrink-0">
                      <GaugeChart
                        value={budget.usagePercentage}
                        maxValue={100}
                        size={140}
                        status={budget.status}
                      />
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900">
                            {budget.brukareNamn}
                          </h3>
                          <p className="text-sm text-gray-500">
                            Period: {budget.currentPeriodStart.toLocaleDateString('sv-SE')} - {budget.currentPeriodEnd.toLocaleDateString('sv-SE')}
                          </p>
                        </div>
                        {getStatusBadge(budget.status)}
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                        <div>
                          <p className="text-xs text-gray-500 mb-1">Totalt godkänt</p>
                          <p className="text-lg font-semibold text-gray-900">
                            {budget.totalPeriodHours.toFixed(0)} h
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 mb-1">Schemalagt (rått)</p>
                          <p className="text-lg font-semibold text-gray-900">
                            {budget.scheduledHours.toFixed(0)} h
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 mb-1">Omvandlat</p>
                          <p className="text-lg font-semibold text-gray-900">
                            {budget.convertedHours.toFixed(0)} h
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 mb-1">Dagar kvar</p>
                          <p className="text-lg font-semibold text-gray-900 flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {budget.daysRemaining}
                          </p>
                        </div>
                      </div>

                      {/* Progress bar */}
                      <div className="mb-4">
                        <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
                          <span>Användning</span>
                          <span>{budget.usagePercentage.toFixed(1)}%</span>
                        </div>
                        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className={`h-full transition-all ${
                              budget.status === 'green' ? 'bg-success-500' :
                              budget.status === 'yellow' ? 'bg-warning-500' :
                              budget.status === 'orange' ? 'bg-orange-500' :
                              'bg-danger-500'
                            }`}
                            style={{ width: `${Math.min(budget.usagePercentage, 100)}%` }}
                          />
                        </div>
                      </div>

                      {/* Shift type breakdown */}
                      <div className="grid grid-cols-3 gap-3 text-xs">
                        <div className="bg-gray-50 rounded p-2">
                          <p className="text-gray-600 mb-1">Aktiv tid</p>
                          <p className="font-semibold text-gray-900">
                            {budget.shiftTypeBreakdown.aktiv.converted.toFixed(0)} h
                          </p>
                        </div>
                        <div className="bg-gray-50 rounded p-2">
                          <p className="text-gray-600 mb-1">Väntetid (×0.25)</p>
                          <p className="font-semibold text-gray-900">
                            {budget.shiftTypeBreakdown.väntetid.converted.toFixed(0)} h
                          </p>
                        </div>
                        <div className="bg-gray-50 rounded p-2">
                          <p className="text-gray-600 mb-1">Beredskapstid (×0.143)</p>
                          <p className="font-semibold text-gray-900">
                            {budget.shiftTypeBreakdown.beredskapstid.converted.toFixed(0)} h
                          </p>
                        </div>
                      </div>

                      {/* Warning message */}
                      {budget.status === 'red' && (
                        <div className="mt-4 p-3 bg-danger-50 border border-danger-200 rounded-lg">
                          <p className="text-sm text-danger-800">
                            <strong>Varning:</strong> Budget överskriden med {budget.overageHours.toFixed(0)} timmar.
                            Kontakta FK för att diskutera revidering av beslut.
                          </p>
                        </div>
                      )}
                      {budget.status === 'orange' && (
                        <div className="mt-4 p-3 bg-warning-50 border border-warning-200 rounded-lg">
                          <p className="text-sm text-warning-800">
                            <strong>Obs:</strong> Nära budgetgräns. Var försiktig med schemaläggning av nya pass.
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Expand button */}
                  <button
                    onClick={() => toggleExpanded(budget.brukareId)}
                    className="w-full mt-4 pt-4 border-t border-gray-200 flex items-center justify-center gap-2 text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
                  >
                    {isExpanded ? (
                      <>
                        Dölj månadsuppdelning <ChevronUp className="w-4 h-4" />
                      </>
                    ) : (
                      <>
                        Visa månadsuppdelning <ChevronDown className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>

                {/* Monthly breakdown */}
                {isExpanded && (
                  <div className="border-t border-gray-200 p-6 bg-gray-50">
                    <h4 className="text-sm font-semibold text-gray-900 mb-4">Månadsuppdelning</h4>
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b border-gray-200">
                            <th className="text-left py-2 px-3 font-medium text-gray-700">Månad</th>
                            <th className="text-right py-2 px-3 font-medium text-gray-700">Schemalagt</th>
                            <th className="text-right py-2 px-3 font-medium text-gray-700">Omvandlat</th>
                            <th className="text-right py-2 px-3 font-medium text-gray-700">Allokerat</th>
                            <th className="text-right py-2 px-3 font-medium text-gray-700">Användning</th>
                          </tr>
                        </thead>
                        <tbody>
                          {budget.monthlyBreakdown.map((month) => (
                            <tr key={month.monthName} className="border-b border-gray-100">
                              <td className="py-2 px-3 text-gray-900">{month.monthName}</td>
                              <td className="py-2 px-3 text-right text-gray-600">
                                {month.scheduledHours.toFixed(0)} h
                              </td>
                              <td className="py-2 px-3 text-right text-gray-900 font-medium">
                                {month.convertedHours.toFixed(0)} h
                              </td>
                              <td className="py-2 px-3 text-right text-gray-600">
                                {month.monthlyAllocation.toFixed(0)} h
                              </td>
                              <td className="py-2 px-3 text-right">
                                <span className={`font-semibold ${
                                  month.monthUsagePercentage >= 100 ? 'text-danger-600' :
                                  month.monthUsagePercentage >= 90 ? 'text-warning-600' :
                                  'text-success-600'
                                }`}>
                                  {month.monthUsagePercentage.toFixed(1)}%
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </Card>
            );
          })}
        </div>

        {filteredBudgets.length === 0 && (
          <Card>
            <div className="text-center py-12">
              <TrendingUp className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Inga brukare matchar filtret
              </h3>
              <p className="text-gray-500">Prova att välja ett annat filter</p>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
};
