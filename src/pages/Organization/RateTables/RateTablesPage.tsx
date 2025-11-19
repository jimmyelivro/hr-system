import { useState } from 'react';
import { PageHeader } from '../../../components/layout/PageHeader';
import { Card } from '../../../components/data/Card';
import { Badge } from '../../../components/feedback/Badge';
import { Button } from '../../../components/forms/Button';
import { Settings, Plus, Eye, Calendar, TrendingUp, AlertTriangle } from 'lucide-react';
import { mockRateTables } from '../../../data/mockRateTables';
import { RateTableDetail } from './RateTableDetail';
import type { RateTableStatus, Kollektivavtal } from '../../../types';

export const RateTablesPage = () => {
  const [selectedTableId, setSelectedTableId] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<RateTableStatus | 'all'>('all');
  const [kollektivavtalFilter, setKollektivavtalFilter] = useState<Kollektivavtal | 'all'>('all');

  // Filter rate tables
  const filteredTables = mockRateTables.filter(table => {
    const matchesStatus = statusFilter === 'all' || table.status === statusFilter;
    const matchesKollektivavtal = kollektivavtalFilter === 'all' || table.kollektivavtal === kollektivavtalFilter;
    return matchesStatus && matchesKollektivavtal && !table.isArchived;
  });

  // Group by kollektivavtal
  const groupedTables = filteredTables.reduce((acc, table) => {
    if (!acc[table.kollektivavtal]) {
      acc[table.kollektivavtal] = [];
    }
    acc[table.kollektivavtal].push(table);
    return acc;
  }, {} as Record<Kollektivavtal, typeof filteredTables>);

  if (selectedTableId) {
    return (
      <RateTableDetail
        rateTableId={selectedTableId}
        onBack={() => setSelectedTableId(null)}
      />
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

  const getStatusIcon = (status: RateTableStatus) => {
    switch (status) {
      case 'active':
        return <TrendingUp className="w-5 h-5 text-success-500" />;
      case 'scheduled':
        return <Calendar className="w-5 h-5 text-info-500" />;
      case 'historical':
        return <Calendar className="w-5 h-5 text-gray-400" />;
    }
  };

  return (
    <div>
      <PageHeader
        title="Kollektivavtal"
        description="Hantera avtalstabeller och ersättningar"
        icon={Settings}
        actions={
          <>
            <Button variant="primary" icon={Plus} size="sm">
              Ny avtalstabell
            </Button>
          </>
        }
      />

      <div className="p-8">
        {/* Filters */}
        <div className="mb-6 flex gap-4 flex-wrap">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Status
            </label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as RateTableStatus | 'all')}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="all">Alla statusar</option>
              <option value="active">Aktiv</option>
              <option value="scheduled">Schemalagd</option>
              <option value="historical">Historisk</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Kollektivavtal
            </label>
            <select
              value={kollektivavtalFilter}
              onChange={(e) => setKollektivavtalFilter(e.target.value as Kollektivavtal | 'all')}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="all">Alla avtal</option>
              <option value="Kommunal-Vårdföretagarna">Kommunal-Vårdföretagarna</option>
              <option value="Fremia">Fremia</option>
              <option value="SKR/Sobona">SKR/Sobona</option>
            </select>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <Card>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-success-100 rounded-lg">
                <TrendingUp className="w-6 h-6 text-success-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Aktiva avtal</p>
                <p className="text-2xl font-bold text-gray-900">
                  {mockRateTables.filter(t => t.status === 'active').length}
                </p>
              </div>
            </div>
          </Card>

          <Card>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-info-100 rounded-lg">
                <Calendar className="w-6 h-6 text-info-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Schemalagda</p>
                <p className="text-2xl font-bold text-gray-900">
                  {mockRateTables.filter(t => t.status === 'scheduled').length}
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
                <p className="text-sm text-gray-500">Complianceregler</p>
                <p className="text-2xl font-bold text-gray-900">
                  {mockRateTables.reduce((sum, t) => sum + t.complianceRules.length, 0)}
                </p>
              </div>
            </div>
          </Card>
        </div>

        {/* Rate Tables grouped by Kollektivavtal */}
        <div className="space-y-6">
          {Object.entries(groupedTables).map(([kollektivavtal, tables]) => (
            <div key={kollektivavtal}>
              <h2 className="text-lg font-semibold text-gray-900 mb-4">{kollektivavtal}</h2>
              <div className="grid gap-4">
                {tables.map(table => (
                  <Card key={table.rateTableId} padding="none">
                    <div className="p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-3">
                            {getStatusIcon(table.status)}
                            <h3 className="text-lg font-semibold text-gray-900">
                              {table.name}
                            </h3>
                            {getStatusBadge(table.status)}
                          </div>

                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                            <div>
                              <p className="text-xs text-gray-500 mb-1">Grundtimme</p>
                              <p className="text-sm font-medium text-gray-900">
                                {table.baseHourlyRate.toFixed(2)} kr/h
                              </p>
                            </div>
                            <div>
                              <p className="text-xs text-gray-500 mb-1">Kväll OB</p>
                              <p className="text-sm font-medium text-gray-900">
                                +{table.kvallsObPercent}%
                              </p>
                            </div>
                            <div>
                              <p className="text-xs text-gray-500 mb-1">Natt OB</p>
                              <p className="text-sm font-medium text-gray-900">
                                +{table.nattObPercent}%
                              </p>
                            </div>
                            <div>
                              <p className="text-xs text-gray-500 mb-1">Helg OB</p>
                              <p className="text-sm font-medium text-gray-900">
                                +{table.helgObPercent}%
                              </p>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-gray-200">
                            <div>
                              <p className="text-xs text-gray-500 mb-1">Giltig från</p>
                              <p className="text-sm text-gray-900">
                                {table.effectiveFrom.toLocaleDateString('sv-SE')}
                              </p>
                            </div>
                            <div>
                              <p className="text-xs text-gray-500 mb-1">Giltig till</p>
                              <p className="text-sm text-gray-900">
                                {table.effectiveTo?.toLocaleDateString('sv-SE') || '—'}
                              </p>
                            </div>
                            <div>
                              <p className="text-xs text-gray-500 mb-1">Complianceregler</p>
                              <p className="text-sm text-gray-900">
                                {table.complianceRules.length} regler
                              </p>
                            </div>
                            <div>
                              <p className="text-xs text-gray-500 mb-1">Version</p>
                              <p className="text-sm text-gray-900">
                                v{table.version}
                              </p>
                            </div>
                          </div>
                        </div>

                        <Button
                          variant="secondary"
                          size="sm"
                          icon={Eye}
                          onClick={() => setSelectedTableId(table.rateTableId)}
                        >
                          Visa
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>

        {filteredTables.length === 0 && (
          <Card>
            <div className="text-center py-12">
              <Settings className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Inga avtalstabeller hittades
              </h3>
              <p className="text-gray-500 mb-4">
                Inga avtalstabeller matchar de valda filtren
              </p>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  setStatusFilter('all');
                  setKollektivavtalFilter('all');
                }}
              >
                Rensa filter
              </Button>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
};
