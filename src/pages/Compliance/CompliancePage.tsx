import { useState } from 'react';
import { PageHeader } from '../../components/layout/PageHeader';
import { Card } from '../../components/data/Card';
import { Badge } from '../../components/feedback/Badge';
import { Button } from '../../components/forms/Button';
import {
  AlertTriangle,
  Shield,
  CheckCircle,
  XCircle,
  Clock,
} from 'lucide-react';
import {
  mockRateTables,
  mockComplianceViolations,
  mockAssistents,
  mockShifts,
} from '../../data';
import type { Kollektivavtal, ComplianceSeverity } from '../../types';

export const CompliancePage = () => {
  const [selectedKollektivavtal, setSelectedKollektivavtal] = useState<Kollektivavtal | 'all'>('all');

  // Get active rate tables
  const activeRateTables = mockRateTables.filter(rt => rt.status === 'active');

  // Filter violations
  const filteredViolations = mockComplianceViolations.filter(violation => {
    if (selectedKollektivavtal === 'all') return true;

    // Find the shift and assistant to determine kollektivavtal
    const shift = mockShifts.find(s => s.shiftId === violation.scheduleShiftId);
    if (!shift || !shift.assistentId) return false;

    const assistant = mockAssistents.find(a => a.assistentId === shift.assistentId);
    return assistant?.kollektivavtal === selectedKollektivavtal;
  });

  // Calculate compliance stats
  const totalShifts = mockShifts.filter(s => s.status === 'published' || s.status === 'confirmed').length;
  const violationRate = (mockComplianceViolations.length / totalShifts) * 100;

  // Group violations by severity
  const violationsBySeverity = {
    warning: filteredViolations.filter(v => v.severity === 'warning').length,
    critical: filteredViolations.filter(v => v.severity === 'critical').length,
  };

  // Group violations by kollektivavtal
  const violationsByKollektivavtal = activeRateTables.map(rateTable => {
    const assistentsWithThisAvtal = mockAssistents.filter(
      a => a.kollektivavtal === rateTable.kollektivavtal
    );

    const shiftsForThisAvtal = mockShifts.filter(shift =>
      shift.assistentId && assistentsWithThisAvtal.some(a => a.assistentId === shift.assistentId)
    );

    const violationsForThisAvtal = mockComplianceViolations.filter(violation => {
      const shift = mockShifts.find(s => s.shiftId === violation.scheduleShiftId);
      if (!shift || !shift.assistentId) return false;
      return assistentsWithThisAvtal.some(a => a.assistentId === shift.assistentId);
    });

    return {
      kollektivavtal: rateTable.kollektivavtal,
      totalShifts: shiftsForThisAvtal.length,
      violations: violationsForThisAvtal.length,
      complianceRate: shiftsForThisAvtal.length > 0
        ? ((shiftsForThisAvtal.length - violationsForThisAvtal.length) / shiftsForThisAvtal.length) * 100
        : 100,
      rules: rateTable.complianceRules,
    };
  });

  const getSeverityBadge = (severity: ComplianceSeverity) => {
    switch (severity) {
      case 'warning':
        return <Badge variant="warning">Varning</Badge>;
      case 'critical':
        return <Badge variant="danger">Kritisk</Badge>;
    }
  };

  const getSeverityIcon = (severity: ComplianceSeverity) => {
    switch (severity) {
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-warning-500" />;
      case 'critical':
        return <XCircle className="w-5 h-5 text-danger-500" />;
    }
  };

  return (
    <div>
      <PageHeader
        title="Efterlevnad"
        description="Kollektivavtal och regelefterlevnad"
        icon={Shield}
      />

      <div className="p-8">
        {/* Filter */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Kollektivavtal
          </label>
          <select
            value={selectedKollektivavtal}
            onChange={(e) => setSelectedKollektivavtal(e.target.value as Kollektivavtal | 'all')}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="all">Alla kollektivavtal</option>
            <option value="Kommunal-Vårdföretagarna">Kommunal-Vårdföretagarna</option>
            <option value="Fremia">Fremia</option>
            <option value="SKR/Sobona">SKR/Sobona</option>
          </select>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <Card>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-success-100 rounded-lg">
                <CheckCircle className="w-6 h-6 text-success-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Efterlevnadsgrad</p>
                <p className="text-2xl font-bold text-gray-900">
                  {(100 - violationRate).toFixed(1)}%
                </p>
              </div>
            </div>
          </Card>

          <Card>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-warning-100 rounded-lg">
                <AlertTriangle className="w-6 h-6 text-warning-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Varningar</p>
                <p className="text-2xl font-bold text-gray-900">
                  {violationsBySeverity.warning}
                </p>
              </div>
            </div>
          </Card>

          <Card>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-danger-100 rounded-lg">
                <XCircle className="w-6 h-6 text-danger-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Kritiska</p>
                <p className="text-2xl font-bold text-gray-900">
                  {violationsBySeverity.critical}
                </p>
              </div>
            </div>
          </Card>

          <Card>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-primary-100 rounded-lg">
                <Shield className="w-6 h-6 text-primary-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Aktiva avtal</p>
                <p className="text-2xl font-bold text-gray-900">
                  {activeRateTables.length}
                </p>
              </div>
            </div>
          </Card>
        </div>

        {/* Compliance by Kollektivavtal */}
        <Card className="mb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Efterlevnad per kollektivavtal
          </h3>
          <div className="space-y-4">
            {violationsByKollektivavtal.map((data) => (
              <div key={data.kollektivavtal} className="p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h4 className="font-medium text-gray-900">{data.kollektivavtal}</h4>
                    <p className="text-sm text-gray-500">
                      {data.totalShifts} pass • {data.rules.length} regler
                    </p>
                  </div>
                  <div className="text-right">
                    <p className={`text-2xl font-bold ${
                      data.complianceRate >= 95 ? 'text-success-600' :
                      data.complianceRate >= 90 ? 'text-warning-600' :
                      'text-danger-600'
                    }`}>
                      {data.complianceRate.toFixed(1)}%
                    </p>
                    <p className="text-sm text-gray-500">Efterlevnad</p>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all ${
                      data.complianceRate >= 95 ? 'bg-success-500' :
                      data.complianceRate >= 90 ? 'bg-warning-500' :
                      'bg-danger-500'
                    }`}
                    style={{ width: `${data.complianceRate}%` }}
                  ></div>
                </div>

                <div className="mt-3 flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-1 text-success-600">
                    <CheckCircle className="w-4 h-4" />
                    <span>{data.totalShifts - data.violations} pass OK</span>
                  </div>
                  <div className="flex items-center gap-1 text-danger-600">
                    <XCircle className="w-4 h-4" />
                    <span>{data.violations} överträdelser</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Violations List */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">
              Regelöverträdelser ({filteredViolations.length})
            </h3>
            {filteredViolations.length > 0 && (
              <Button variant="secondary" size="sm">
                Exportera rapport
              </Button>
            )}
          </div>

          {filteredViolations.length > 0 ? (
            <div className="space-y-3">
              {filteredViolations.map((violation) => {
                const assistant = mockAssistents.find(a => a.assistentId === violation.assistentId);

                return (
                  <div
                    key={violation.violationId}
                    className="p-4 border-l-4 border-warning-500 bg-warning-50 rounded-r-lg"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          {getSeverityIcon(violation.severity)}
                          <h4 className="font-medium text-gray-900">
                            {violation.ruleViolated === 'rest_period' ? 'Viloperiod' :
                             violation.ruleViolated === 'max_consecutive_days' ? 'Max dagar i följd' :
                             'Övertid'}
                          </h4>
                          {getSeverityBadge(violation.severity)}
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm mb-3">
                          <div>
                            <p className="text-gray-500">Assistent</p>
                            <p className="font-medium text-gray-900">{assistant?.fullName || 'Okänd'}</p>
                          </div>
                          <div>
                            <p className="text-gray-500">Krav</p>
                            <p className="font-medium text-gray-900">
                              {violation.requiredValue} {
                                violation.ruleViolated === 'rest_period' ? 'timmar' :
                                violation.ruleViolated === 'max_consecutive_days' ? 'dagar' :
                                'h/vecka'
                              }
                            </p>
                          </div>
                          <div>
                            <p className="text-gray-500">Verkligt värde</p>
                            <p className="font-medium text-danger-600">
                              {violation.actualValue} {
                                violation.ruleViolated === 'rest_period' ? 'timmar' :
                                violation.ruleViolated === 'max_consecutive_days' ? 'dagar' :
                                'h/vecka'
                              }
                            </p>
                          </div>
                          <div>
                            <p className="text-gray-500">Datum</p>
                            <p className="font-medium text-gray-900">
                              {violation.timestamp.toLocaleDateString('sv-SE')}
                            </p>
                          </div>
                        </div>

                        {violation.overrideReason && (
                          <div className="mt-3 p-3 bg-white rounded border border-gray-200">
                            <div className="flex items-start gap-2">
                              <Clock className="w-4 h-4 text-primary-500 mt-0.5" />
                              <div>
                                <p className="text-sm font-medium text-gray-900">Godkänd undantag</p>
                                <p className="text-sm text-gray-600">{violation.overrideReason}</p>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-12">
              <CheckCircle className="w-16 h-16 text-success-500 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Inga överträdelser
              </h3>
              <p className="text-gray-500">
                {selectedKollektivavtal === 'all'
                  ? 'Alla pass följer kollektivavtalens regler'
                  : `Inga överträdelser för ${selectedKollektivavtal}`}
              </p>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};
