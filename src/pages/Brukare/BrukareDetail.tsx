import { useState } from 'react';
import { PageHeader } from '../../components/layout/PageHeader';
import { Card } from '../../components/data/Card';
import { Badge } from '../../components/feedback/Badge';
import { Button } from '../../components/forms/Button';
import {
  ArrowLeft,
  Edit,
  FileText,
  TrendingUp,
  Calendar,
  File,
  MessageSquare,
  Phone,
  Mail,
  MapPin,
  User,
  Download,
  Plus,
} from 'lucide-react';
import {
  mockBrukare,
  mockGenomforeplaner,
  mockBrukareDocuments,
  mockBrukareNotes,
  mockBeslut,
  mockBudgetProjections,
} from '../../data';

interface BrukareDetailProps {
  brukareId: string;
  onBack: () => void;
}

type TabType = 'overview' | 'genomforeplan' | 'documents' | 'notes';

export const BrukareDetail: React.FC<BrukareDetailProps> = ({ brukareId, onBack }) => {
  const [activeTab, setActiveTab] = useState<TabType>('overview');

  const brukare = mockBrukare.find(b => b.brukareId === brukareId);
  const genomforeplan = mockGenomforeplaner.find(g => g.brukareId === brukareId);
  const documents = mockBrukareDocuments.filter(d => d.brukareId === brukareId);
  const notes = mockBrukareNotes.filter(n => n.brukareId === brukareId);
  const beslut = mockBeslut.find(b => b.brukareId === brukareId && b.status === 'active');
  const budget = mockBudgetProjections.find(b => b.brukareId === brukareId);

  if (!brukare) {
    return <div>Brukare hittades inte</div>;
  }

  const tabs = [
    { id: 'overview' as TabType, label: 'Översikt', icon: User },
    { id: 'genomforeplan' as TabType, label: 'Genomförandeplan', icon: FileText },
    { id: 'documents' as TabType, label: 'Dokument', icon: File, count: documents.length },
    { id: 'notes' as TabType, label: 'Anteckningar', icon: MessageSquare, count: notes.length },
  ];

  return (
    <div>
      <PageHeader
        title={`${brukare.fornamn} ${brukare.efternamn}`}
        description={brukare.preferredName && brukare.preferredName !== brukare.fornamn ? `Föredrar: ${brukare.preferredName}` : undefined}
        icon={User}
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

      <div className="p-8">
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
                {tab.count !== undefined && (
                  <span className="ml-1 px-2 py-0.5 text-xs rounded-full bg-gray-100 text-gray-600">
                    {tab.count}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Personal Info */}
            <Card>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Personuppgifter</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                <div>
                  <p className="text-sm text-gray-500 mb-1">Personnummer</p>
                  <p className="text-sm font-medium text-gray-900">{brukare.personnummer}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">Status</p>
                  <Badge variant={brukare.status === 'active' ? 'success' : 'gray'}>
                    {brukare.status === 'active' ? 'Aktiv' : 'Inaktiv'}
                  </Badge>
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">Täckningstyp</p>
                  <p className="text-sm font-medium text-gray-900">
                    {brukare.coverageType === '24_7' ? '24/7' : 'Dagtid'}
                  </p>
                </div>
              </div>
            </Card>

            {/* Contact Info */}
            <Card>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Kontaktuppgifter</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-gray-400 mt-0.5" />
                  <div>
                    <p className="text-sm text-gray-500">Adress</p>
                    <p className="text-sm font-medium text-gray-900">{brukare.address}</p>
                    <p className="text-sm font-medium text-gray-900">
                      {brukare.postalCode} {brukare.city}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-500">Telefon</p>
                    <p className="text-sm font-medium text-gray-900">{brukare.phone}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-500">E-post</p>
                    <p className="text-sm font-medium text-gray-900">{brukare.email}</p>
                  </div>
                </div>
                <div className="pt-4 border-t border-gray-200">
                  <p className="text-sm text-gray-500 mb-2">Nödkontakt</p>
                  <p className="text-sm font-medium text-gray-900">{brukare.emergencyContactName}</p>
                  <p className="text-sm text-gray-600">{brukare.emergencyContactPhone}</p>
                </div>
              </div>
            </Card>

            {/* Quick Links */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {beslut && (
                <Card className="hover:shadow-md transition-shadow cursor-pointer">
                  <div className="flex items-start gap-3">
                    <FileText className="w-8 h-8 text-primary-600" />
                    <div>
                      <p className="text-sm text-gray-500 mb-1">Aktivt beslut</p>
                      <p className="text-lg font-semibold text-gray-900">{beslut.timmarPerVecka} h/v</p>
                      <p className="text-xs text-gray-500">
                        {beslut.giltigFran.toLocaleDateString('sv-SE')} - {beslut.giltigTill.toLocaleDateString('sv-SE')}
                      </p>
                    </div>
                  </div>
                </Card>
              )}
              {budget && (
                <Card className="hover:shadow-md transition-shadow cursor-pointer">
                  <div className="flex items-start gap-3">
                    <TrendingUp className="w-8 h-8 text-primary-600" />
                    <div>
                      <p className="text-sm text-gray-500 mb-1">Budget status</p>
                      <p className={`text-lg font-semibold ${
                        budget.status === 'green' ? 'text-success-600' :
                        budget.status === 'yellow' ? 'text-warning-600' :
                        budget.status === 'orange' ? 'text-warning-600' :
                        'text-danger-600'
                      }`}>
                        {budget.usagePercentage.toFixed(1)}%
                      </p>
                      <p className="text-xs text-gray-500">{budget.daysRemaining} dagar kvar</p>
                    </div>
                  </div>
                </Card>
              )}
              <Card className="hover:shadow-md transition-shadow cursor-pointer">
                <div className="flex items-start gap-3">
                  <Calendar className="w-8 h-8 text-primary-600" />
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Schema</p>
                    <p className="text-lg font-semibold text-gray-900">Vecka 45</p>
                    <p className="text-xs text-gray-500">Visa fullständigt schema</p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        )}

        {/* Genomförandeplan Tab */}
        {activeTab === 'genomforeplan' && genomforeplan && (
          <div className="space-y-6">
            <Card>
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Genomförandeplan</h3>
                <Button variant="secondary" size="sm" icon={Edit}>
                  Redigera
                </Button>
              </div>

              <div className="mb-6">
                <h4 className="text-sm font-medium text-gray-700 mb-3">Krävda kompetenser</h4>
                <div className="flex flex-wrap gap-2">
                  {genomforeplan.requiredCompetencies.map((comp) => (
                    <Badge key={comp} variant="info">
                      {comp}
                    </Badge>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-sm font-medium text-gray-700 mb-3">Särskilda behov och anpassningar</h4>
                <div
                  className="prose prose-sm max-w-none"
                  dangerouslySetInnerHTML={{ __html: genomforeplan.specialNeeds }}
                />
              </div>

              <div className="mt-6 pt-6 border-t border-gray-200 text-sm text-gray-500">
                Senast uppdaterad: {genomforeplan.updatedAt.toLocaleDateString('sv-SE')} av {genomforeplan.updatedBy}
              </div>
            </Card>
          </div>
        )}

        {/* Documents Tab */}
        {activeTab === 'documents' && (
          <div className="space-y-4">
            <div className="flex justify-end">
              <Button variant="primary" size="sm" icon={Plus}>
                Ladda upp dokument
              </Button>
            </div>

            {documents.length > 0 ? (
              documents.map((doc) => (
                <Card key={doc.documentId} padding="none">
                  <div className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center">
                        <File className="w-5 h-5 text-primary-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{doc.filename}</p>
                        <div className="flex items-center gap-3 text-sm text-gray-500">
                          <span>{(doc.fileSize / 1024).toFixed(0)} KB</span>
                          <span>•</span>
                          <span>{doc.uploadedAt.toLocaleDateString('sv-SE')}</span>
                          <span>•</span>
                          <span>{doc.uploadedBy}</span>
                        </div>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm" icon={Download}>
                      Ladda ner
                    </Button>
                  </div>
                </Card>
              ))
            ) : (
              <Card>
                <div className="text-center py-12">
                  <File className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Inga dokument</h3>
                  <p className="text-gray-500">Ladda upp dokument för att komma igång</p>
                </div>
              </Card>
            )}
          </div>
        )}

        {/* Notes Tab */}
        {activeTab === 'notes' && (
          <div className="space-y-4">
            <div className="flex justify-end">
              <Button variant="primary" size="sm" icon={Plus}>
                Ny anteckning
              </Button>
            </div>

            {notes.length > 0 ? (
              notes.map((note) => (
                <Card key={note.noteId}>
                  <div className="flex items-start justify-between mb-3">
                    <div className="text-sm text-gray-500">
                      {note.createdAt.toLocaleDateString('sv-SE')} av {note.createdBy}
                    </div>
                    <Button variant="ghost" size="sm" icon={Edit}>
                      Redigera
                    </Button>
                  </div>
                  <div
                    className="prose prose-sm max-w-none"
                    dangerouslySetInnerHTML={{ __html: note.content }}
                  />
                </Card>
              ))
            ) : (
              <Card>
                <div className="text-center py-12">
                  <MessageSquare className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Inga anteckningar</h3>
                  <p className="text-gray-500">Lägg till en anteckning för att komma igång</p>
                </div>
              </Card>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
