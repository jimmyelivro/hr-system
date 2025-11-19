import { useState } from 'react';
import { PageHeader } from '../../../components/layout/PageHeader';
import { Card } from '../../../components/data/Card';
import { Badge } from '../../../components/feedback/Badge';
import { Button } from '../../../components/forms/Button';
import {
  ArrowLeft,
  Edit,
  Archive,
  Calendar,
  AlertCircle,
  Clock,
  DollarSign,
  ShieldAlert,
} from 'lucide-react';
import { mockRateTables, mockRateTableAuditLog } from '../../../data/mockRateTables';
import type { RateTableStatus, ComplianceSeverity } from '../../../types';

interface RateTableDetailProps {
  rateTableId: string;
  onBack: () => void;
}

export const RateTableDetail = ({ rateTableId, onBack }: RateTableDetailProps) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'compliance' | 'audit'>('overview');

  const rateTable = mockRateTables.find(t => t.rateTableId === rateTableId);
  const auditLog = mockRateTableAuditLog.filter(log => log.rateTableId === rateTableId);

  if (!rateTable) {
    return (
      <div>
        <PageHeader
          title="Avtalstabell hittades inte"
          description="Den valda avtalstabellen kunde inte hittas"
          icon={AlertCircle}
        />
      </div>
    );
  }

  const getStatusBadge = (status: RateTableStatus) => {
    switch (status) {
      case 'active':
        return <Badge variant="success">Aktiv</Badge>;
      case 'scheduled':
        return <Badge variant="info">Schemalagd</Badge>;
      case 'historical':
        return <Badge variant="gray">Historisk</Badge>;
    }
  };

  const getSeverityBadge = (severity: ComplianceSeverity) => {
    switch (severity) {
      case 'warning':
        return <Badge variant="warning">Varning</Badge>;
      case 'critical':
        return <Badge variant="danger">Kritisk</Badge>;
    }
  };

  const tabs = [
    { id: 'overview' as const, label: 'Översikt', icon: DollarSign },
    { id: 'compliance' as const, label: 'Complianceregler', icon: ShieldAlert },
    { id: 'audit' as const, label: 'Ändringshistorik', icon: Clock },
  ];

  return (
    <div>
      <PageHeader
        title={rateTable.name}
        description={`${rateTable.kollektivavtal} • Version ${rateTable.version}`}
        icon={Calendar}
        actions={
          <>
            <Button variant="secondary" icon={ArrowLeft} size="sm" onClick={onBack}>
              Tillbaka
            </Button>
            <Button variant="secondary" icon={Edit} size="sm">
              Redigera
            </Button>
            <Button variant="danger" icon={Archive} size="sm">
              Arkivera
            </Button>
          </>
        }
      />

      <div className="p-8">
        {/* Status Badge */}
        <div className="mb-6">
          {getStatusBadge(rateTable.status)}
        </div>

        {/* Tabs */}
        <div className="mb-6 border-b border-gray-200">
          <div className="flex gap-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? 'border-primary-500 text-primary-700'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Basic Information */}
              <Card>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Grundinformation</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Kollektivavtal</p>
                    <p className="text-base font-medium text-gray-900">{rateTable.kollektivavtal}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Status</p>
                    <p className="text-base font-medium text-gray-900">
                      {rateTable.status === 'active' ? 'Aktiv' :
                       rateTable.status === 'scheduled' ? 'Schemalagd' : 'Historisk'}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Version</p>
                    <p className="text-base font-medium text-gray-900">v{rateTable.version}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Giltig från</p>
                    <p className="text-base font-medium text-gray-900">
                      {rateTable.effectiveFrom.toLocaleDateString('sv-SE')}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Giltig till</p>
                    <p className="text-base font-medium text-gray-900">
                      {rateTable.effectiveTo?.toLocaleDateString('sv-SE') || 'Tillsvidare'}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Skapad av</p>
                    <p className="text-base font-medium text-gray-900">{rateTable.createdBy}</p>
                  </div>
                </div>
              </Card>

              {/* Rate Information */}
              <Card>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Timlöner och ersättningar</h3>
                <div className="space-y-6">
                  {/* Base Rate */}
                  <div>
                    <h4 className="text-sm font-medium text-gray-700 mb-3">Grundtimme</h4>
                    <div className="bg-primary-50 p-4 rounded-lg">
                      <p className="text-3xl font-bold text-primary-900">
                        {rateTable.baseHourlyRate.toFixed(2)} kr/h
                      </p>
                    </div>
                  </div>

                  {/* OB-tillägg */}
                  <div>
                    <h4 className="text-sm font-medium text-gray-700 mb-3">OB-tillägg</h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <p className="text-sm text-gray-600 mb-1">Kväll (18:00-22:00)</p>
                        <p className="text-2xl font-bold text-gray-900">+{rateTable.kvallsObPercent}%</p>
                        <p className="text-sm text-gray-500 mt-1">
                          = {(rateTable.baseHourlyRate * (1 + rateTable.kvallsObPercent / 100)).toFixed(2)} kr/h
                        </p>
                      </div>
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <p className="text-sm text-gray-600 mb-1">Natt (22:00-07:00)</p>
                        <p className="text-2xl font-bold text-gray-900">+{rateTable.nattObPercent}%</p>
                        <p className="text-sm text-gray-500 mt-1">
                          = {(rateTable.baseHourlyRate * (1 + rateTable.nattObPercent / 100)).toFixed(2)} kr/h
                        </p>
                      </div>
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <p className="text-sm text-gray-600 mb-1">Helg & Röd dag</p>
                        <p className="text-2xl font-bold text-gray-900">+{rateTable.helgObPercent}%</p>
                        <p className="text-sm text-gray-500 mt-1">
                          = {(rateTable.baseHourlyRate * (1 + rateTable.helgObPercent / 100)).toFixed(2)} kr/h
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Jour Multipliers */}
                  <div>
                    <h4 className="text-sm font-medium text-gray-700 mb-3">Jourersättning (Konverteringsmultiplikatorer)</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <p className="text-sm text-gray-600 mb-1">Väntetid</p>
                        <p className="text-2xl font-bold text-gray-900">×{rateTable.vantetidMultiplier}</p>
                        <p className="text-sm text-gray-500 mt-1">
                          1 timme väntetid = {(1 * rateTable.vantetidMultiplier).toFixed(2)} timmar i beslut
                        </p>
                      </div>
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <p className="text-sm text-gray-600 mb-1">Beredskapstid</p>
                        <p className="text-2xl font-bold text-gray-900">×{rateTable.beredskapstidMultiplier}</p>
                        <p className="text-sm text-gray-500 mt-1">
                          1 timme beredskap = {(1 * rateTable.beredskapstidMultiplier).toFixed(3)} timmar i beslut
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          )}

          {activeTab === 'compliance' && (
            <Card>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Complianceregler ({rateTable.complianceRules.length})
              </h3>

              {rateTable.complianceRules.length > 0 ? (
                <div className="space-y-4">
                  {rateTable.complianceRules.map((rule) => (
                    <div
                      key={rule.ruleId}
                      className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <ShieldAlert className={`w-5 h-5 ${
                              rule.severity === 'critical' ? 'text-danger-500' : 'text-warning-500'
                            }`} />
                            <h4 className="font-medium text-gray-900">{rule.description}</h4>
                            {getSeverityBadge(rule.severity)}
                          </div>

                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-3 text-sm">
                            <div>
                              <p className="text-gray-500">Regeltyp</p>
                              <p className="font-medium text-gray-900">
                                {rule.ruleType === 'rest_period' ? 'Viloperiod' :
                                 rule.ruleType === 'max_consecutive_days' ? 'Max dagar i följd' :
                                 'Övertidsgräns'}
                              </p>
                            </div>
                            <div>
                              <p className="text-gray-500">Tröskelvärde</p>
                              <p className="font-medium text-gray-900">
                                {rule.threshold} {rule.ruleType === 'rest_period' ? 'timmar' :
                                 rule.ruleType === 'max_consecutive_days' ? 'dagar' : 'h/vecka'}
                              </p>
                            </div>
                            <div>
                              <p className="text-gray-500">Svårighetsgrad</p>
                              <p className="font-medium text-gray-900">
                                {rule.severity === 'critical' ? 'Kritisk' : 'Varning'}
                              </p>
                            </div>
                            <div>
                              <p className="text-gray-500">Blockerar schemaläggning</p>
                              <p className="font-medium text-gray-900">
                                {rule.isBlocking ? 'Ja' : 'Nej'}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <ShieldAlert className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-500">Inga complianceregler definierade</p>
                </div>
              )}
            </Card>
          )}

          {activeTab === 'audit' && (
            <Card>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Ändringshistorik ({auditLog.length})
              </h3>

              {auditLog.length > 0 ? (
                <div className="space-y-3">
                  {auditLog.map((log) => (
                    <div
                      key={log.auditId}
                      className="p-4 border-l-4 border-primary-500 bg-gray-50"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <Clock className="w-4 h-4 text-gray-500" />
                            <span className="text-sm font-medium text-gray-900">
                              {log.changeType === 'created' ? 'Skapad' :
                               log.changeType === 'updated' ? 'Uppdaterad' :
                               log.changeType === 'activated' ? 'Aktiverad' :
                               log.changeType === 'deactivated' ? 'Inaktiverad' :
                               'Arkiverad'}
                            </span>
                          </div>

                          <p className="text-sm text-gray-600">
                            {log.userName}
                          </p>

                          {log.fieldName && (
                            <div className="mt-2 text-sm">
                              <span className="text-gray-600">Ändrat fält: </span>
                              <span className="font-medium text-gray-900">{log.fieldName}</span>
                              <div className="flex items-center gap-2 mt-1">
                                <span className="text-gray-500 line-through">{log.oldValue}</span>
                                <span className="text-gray-400">→</span>
                                <span className="text-primary-600 font-medium">{log.newValue}</span>
                              </div>
                            </div>
                          )}
                        </div>

                        <div className="text-right text-sm text-gray-500">
                          <p>{log.timestamp.toLocaleDateString('sv-SE')}</p>
                          <p>{log.timestamp.toLocaleTimeString('sv-SE', { hour: '2-digit', minute: '2-digit' })}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Clock className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-500">Ingen ändringshistorik tillgänglig</p>
                </div>
              )}
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};
