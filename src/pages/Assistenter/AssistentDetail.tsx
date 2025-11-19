import { PageHeader } from '../../components/layout/PageHeader';
import { Card } from '../../components/data/Card';
import { Badge } from '../../components/feedback/Badge';
import { Button } from '../../components/forms/Button';
import {
  ArrowLeft,
  Edit,
  Phone,
  Mail,
  UserCircle,
  Award,
  AlertTriangle,
  Bell,
  Plus,
} from 'lucide-react';
import { mockAssistents, mockAssistentCompetencies } from '../../data';

interface AssistentDetailProps {
  assistentId: string;
  onBack: () => void;
}

export const AssistentDetail: React.FC<AssistentDetailProps> = ({ assistentId, onBack }) => {
  const assistent = mockAssistents.find(a => a.assistentId === assistentId);
  const competencies = mockAssistentCompetencies.filter(c => c.assistentId === assistentId);

  if (!assistent) {
    return <div>Assistent hittades inte</div>;
  }

  const validCompetencies = competencies.filter(c => c.status === 'valid');
  const expiringCompetencies = competencies.filter(c => c.status === 'expiring_soon');
  const expiredCompetencies = competencies.filter(c => c.status === 'expired');

  const getCompetencyBadgeVariant = (status: string) => {
    switch (status) {
      case 'valid':
        return 'success';
      case 'expiring_soon':
        return 'warning';
      case 'expired':
        return 'danger';
      default:
        return 'gray';
    }
  };

  return (
    <div>
      <PageHeader
        title={assistent.fullName}
        description={`Anställd sedan ${assistent.employmentStartDate.toLocaleDateString('sv-SE')}`}
        icon={UserCircle}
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
        {/* Personal Info */}
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Personuppgifter</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            <div>
              <p className="text-sm text-gray-500 mb-1">Personnummer</p>
              <p className="text-sm font-medium text-gray-900">{assistent.personnummer}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">Status</p>
              <Badge variant={assistent.status === 'active' ? 'success' : 'gray'}>
                {assistent.status === 'active' ? 'Aktiv' : assistent.status === 'on_leave' ? 'Tjänstledig' : 'Avslutad'}
              </Badge>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">Kollektivavtal</p>
              <p className="text-sm font-medium text-gray-900">{assistent.kollektivavtal}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">Gällande från</p>
              <p className="text-sm font-medium text-gray-900">
                {assistent.kollektivavtalEffectiveDate.toLocaleDateString('sv-SE')}
              </p>
            </div>
          </div>
        </Card>

        {/* Contact Info */}
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Kontaktuppgifter</h3>
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-gray-400" />
              <div>
                <p className="text-sm text-gray-500">Telefon</p>
                <p className="text-sm font-medium text-gray-900">{assistent.phone}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-gray-400" />
              <div>
                <p className="text-sm text-gray-500">E-post</p>
                <p className="text-sm font-medium text-gray-900">{assistent.email}</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Notification Preferences */}
        <Card>
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Aviseringsinställningar</h3>
              <p className="text-sm text-gray-500 mt-1">Hur assistenten får meddelanden</p>
            </div>
            <Button variant="secondary" size="sm" icon={Edit}>
              Redigera
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <p className="text-sm text-gray-500 mb-2">Passpåminnelse</p>
              <div className="flex items-center gap-2">
                <Bell className="w-4 h-4 text-primary-600" />
                <p className="text-sm font-medium text-gray-900">
                  {assistent.notificationPreferences.shiftReminderTiming === '15min' ? '15 min före' :
                   assistent.notificationPreferences.shiftReminderTiming === '1hour' ? '1 timme före' :
                   assistent.notificationPreferences.shiftReminderTiming === '4hours' ? '4 timmar före' : 'Av'}
                </p>
              </div>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-2">Schemaändringar</p>
              <p className="text-sm font-medium text-gray-900 capitalize">
                {assistent.notificationPreferences.scheduleChangeMethod}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-2">Nödkontakt</p>
              <p className="text-sm font-medium text-gray-900 capitalize">
                {assistent.notificationPreferences.emergencyContactMethod}
              </p>
            </div>
          </div>
        </Card>

        {/* Competencies */}
        <Card>
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Kompetenser & Delegationer</h3>
              <p className="text-sm text-gray-500 mt-1">
                {validCompetencies.length} giltiga, {expiringCompetencies.length} utgår snart, {expiredCompetencies.length} utgångna
              </p>
            </div>
            <Button variant="primary" size="sm" icon={Plus}>
              Lägg till
            </Button>
          </div>

          {/* Expired Competencies Warning */}
          {expiredCompetencies.length > 0 && (
            <div className="mb-6 p-4 bg-danger-50 border border-danger-200 rounded-lg flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-danger-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-danger-900">
                  {expiredCompetencies.length} utgångna kompetenser
                </p>
                <p className="text-sm text-danger-700 mt-1">
                  Uppdatera eller förnya dessa kompetenser så snart som möjligt
                </p>
              </div>
            </div>
          )}

          {/* Expiring Soon Warning */}
          {expiringCompetencies.length > 0 && expiredCompetencies.length === 0 && (
            <div className="mb-6 p-4 bg-warning-50 border border-warning-200 rounded-lg flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-warning-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-warning-900">
                  {expiringCompetencies.length} kompetenser utgår inom 30 dagar
                </p>
                <p className="text-sm text-warning-700 mt-1">
                  Planera förnyelse för att undvika avbrott
                </p>
              </div>
            </div>
          )}

          {/* Competency Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {competencies.map((comp) => (
              <Card key={comp.competencyId} padding="sm" className={`border-l-4 ${
                comp.status === 'valid' ? 'border-l-success-500' :
                comp.status === 'expiring_soon' ? 'border-l-warning-500' :
                'border-l-danger-500'
              }`}>
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-start gap-3">
                    <Award className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                      comp.status === 'valid' ? 'text-success-600' :
                      comp.status === 'expiring_soon' ? 'text-warning-600' :
                      'text-danger-600'
                    }`} />
                    <div>
                      <h4 className="font-medium text-gray-900">{comp.competencyName}</h4>
                      {comp.certificateNumber && (
                        <p className="text-xs text-gray-500 mt-1">
                          Certifikat: {comp.certificateNumber}
                        </p>
                      )}
                    </div>
                  </div>
                  <Badge variant={getCompetencyBadgeVariant(comp.status)}>
                    {comp.status === 'valid' ? 'Giltig' :
                     comp.status === 'expiring_soon' ? 'Utgår snart' : 'Utgången'}
                  </Badge>
                </div>

                <div className="grid grid-cols-2 gap-4 mt-3 text-xs">
                  <div>
                    <p className="text-gray-500">Utfärdad</p>
                    <p className="text-gray-900 font-medium">
                      {comp.issuedDate.toLocaleDateString('sv-SE')}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500">Utgår</p>
                    <p className={`font-medium ${
                      comp.status === 'expired' ? 'text-danger-600' :
                      comp.status === 'expiring_soon' ? 'text-warning-600' :
                      'text-gray-900'
                    }`}>
                      {comp.expiryDate.toLocaleDateString('sv-SE')}
                      {comp.status !== 'expired' && (
                        <span className="ml-1">
                          ({comp.daysUntilExpiry} dagar)
                        </span>
                      )}
                    </p>
                  </div>
                </div>

                <div className="mt-3 pt-3 border-t border-gray-200">
                  <p className="text-xs text-gray-500">
                    {comp.issuingOrganization}
                  </p>
                </div>
              </Card>
            ))}
          </div>

          {competencies.length === 0 && (
            <div className="text-center py-12">
              <Award className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Inga kompetenser registrerade
              </h3>
              <p className="text-gray-500">Lägg till kompetenser för att komma igång</p>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};
