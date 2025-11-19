import { PageHeader } from '../../components/layout/PageHeader';
import { Card } from '../../components/data/Card';
import { Badge } from '../../components/feedback/Badge';
import { Button } from '../../components/forms/Button';
import { ArrowLeft, Edit, FileText, Calendar, Clock } from 'lucide-react';
import { mockBeslut, mockBrukare, mockBeslutAuditLog } from '../../data';

interface BeslutDetailProps {
  beslutId: string;
  onBack: () => void;
}

export const BeslutDetail: React.FC<BeslutDetailProps> = ({ beslutId, onBack }) => {
  const beslut = mockBeslut.find(b => b.beslutId === beslutId);
  const brukare = beslut ? mockBrukare.find(b => b.brukareId === beslut.brukareId) : null;
  const auditLogs = mockBeslutAuditLog.filter(log => log.beslutId === beslutId);

  if (!beslut || !brukare) {
    return <div>Beslut hittades inte</div>;
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge variant="success">Aktivt</Badge>;
      case 'upcoming':
        return <Badge variant="info">Kommande</Badge>;
      case 'expired':
        return <Badge variant="gray">Utgånget</Badge>;
      default:
        return <Badge variant="gray">{status}</Badge>;
    }
  };

  return (
    <div>
      <PageHeader
        title={`Beslut: ${beslut.beslutsnummer}`}
        description={`${brukare.fornamn} ${brukare.efternamn}`}
        icon={FileText}
        actions={
          <>
            <Button variant="secondary" size="sm" icon={ArrowLeft} onClick={onBack}>
              Tillbaka
            </Button>
            <Button variant="primary" size="sm" icon={Edit}>
              Redigera
            </Button>
          </>
        }
      />

      <div className="p-8 space-y-6">
        {/* Basic Info */}
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Grundläggande information</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            <div>
              <p className="text-sm text-gray-500 mb-1">Beslutsnummer</p>
              <p className="text-sm font-medium text-gray-900">{beslut.beslutsnummer}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">Status</p>
              {getStatusBadge(beslut.status)}
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">Version</p>
              <p className="text-sm font-medium text-gray-900">v{beslut.version}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">Godkända timmar/vecka</p>
              <p className="text-lg font-semibold text-gray-900">{beslut.timmarPerVecka} h</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">Täckningstyp</p>
              <p className="text-sm font-medium text-gray-900">
                {beslut.requires24_7Coverage ? '24/7 (dygnet runt)' : 'Dagtid'}
              </p>
            </div>
          </div>
        </Card>

        {/* Validity Period */}
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Giltighetstid</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start gap-3">
              <Calendar className="w-5 h-5 text-primary-600 mt-0.5" />
              <div>
                <p className="text-sm text-gray-500 mb-1">Giltigt från</p>
                <p className="text-sm font-medium text-gray-900">
                  {beslut.giltigFran.toLocaleDateString('sv-SE', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric'
                  })}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Calendar className="w-5 h-5 text-primary-600 mt-0.5" />
              <div>
                <p className="text-sm text-gray-500 mb-1">Giltigt till</p>
                <p className="text-sm font-medium text-gray-900">
                  {beslut.giltigTill.toLocaleDateString('sv-SE', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric'
                  })}
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* 6-Month Period */}
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Aktuell 6-månadersperiod (184 dagar)</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <p className="text-sm text-gray-500 mb-1">Period start</p>
              <p className="text-sm font-medium text-gray-900">
                {beslut.periodStart.toLocaleDateString('sv-SE')}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">Period slut</p>
              <p className="text-sm font-medium text-gray-900">
                {beslut.periodEnd.toLocaleDateString('sv-SE')}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-primary-600" />
              <div>
                <p className="text-sm text-gray-500 mb-1">Dagar kvar</p>
                <p className="text-lg font-semibold text-gray-900">{beslut.daysRemaining}</p>
              </div>
            </div>
          </div>

          <div className="mt-4 p-4 bg-primary-50 rounded-lg">
            <p className="text-sm text-primary-900">
              <strong>Info:</strong> FK mäter assistans i 6-månadersperioder om 184 dagar.
              När en period tar slut börjar en ny automatiskt.
            </p>
          </div>
        </Card>

        {/* Shift Type Breakdown */}
        {(beslut.aktivTidHours || beslut.vantetidHours || beslut.beredskapstidHours) && (
          <Card>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Timfördelning per typ</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {beslut.aktivTidHours && (
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Aktiv tid</p>
                  <p className="text-2xl font-bold text-gray-900">{beslut.aktivTidHours} h</p>
                  <p className="text-xs text-gray-500 mt-1">Omvandlingsfaktor: ×1</p>
                </div>
              )}
              {beslut.vantetidHours && (
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Väntetid</p>
                  <p className="text-2xl font-bold text-gray-900">{beslut.vantetidHours} h</p>
                  <p className="text-xs text-gray-500 mt-1">Omvandlingsfaktor: ×0.25</p>
                </div>
              )}
              {beslut.beredskapstidHours && (
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Beredskapstid</p>
                  <p className="text-2xl font-bold text-gray-900">{beslut.beredskapstidHours} h</p>
                  <p className="text-xs text-gray-500 mt-1">Omvandlingsfaktor: ×0.143</p>
                </div>
              )}
            </div>

            <div className="mt-4 pt-4 border-t border-gray-200">
              <p className="text-sm text-gray-600">
                Totalt: <span className="font-semibold text-gray-900">{beslut.timmarPerVecka} timmar/vecka</span>
              </p>
            </div>
          </Card>
        )}

        {/* Audit Log */}
        {auditLogs.length > 0 && (
          <Card>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Ändringshistorik</h3>
            <div className="space-y-3">
              {auditLogs.map((log) => (
                <div key={log.auditId} className="flex items-start gap-4 p-3 bg-gray-50 rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <Badge variant={log.action === 'created' ? 'success' : 'info'}>
                        {log.action === 'created' ? 'Skapad' :
                         log.action === 'updated' ? 'Uppdaterad' : 'Raderad'}
                      </Badge>
                      <span className="text-sm text-gray-600">
                        {log.timestamp.toLocaleDateString('sv-SE')} {log.timestamp.toLocaleTimeString('sv-SE')}
                      </span>
                    </div>
                    <p className="text-sm text-gray-900">
                      Av: <span className="font-medium">{log.userName}</span>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}
      </div>
    </div>
  );
};
