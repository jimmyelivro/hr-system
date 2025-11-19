import { useState } from 'react';
import { PageHeader } from '../../components/layout/PageHeader';
import { Card } from '../../components/data/Card';
import { Badge } from '../../components/feedback/Badge';
import { Button } from '../../components/forms/Button';
import { UserCircle, Plus, Search, Eye, Calendar, AlertCircle } from 'lucide-react';
import { mockAssistents, mockAssistentCompetencies } from '../../data';
import { AssistentDetail } from './AssistentDetail';

export const AssistenterPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedAssistentId, setSelectedAssistentId] = useState<string | null>(null);

  const filteredAssistenter = mockAssistents.filter(assistent =>
    assistent.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    assistent.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (selectedAssistentId) {
    return (
      <AssistentDetail
        assistentId={selectedAssistentId}
        onBack={() => setSelectedAssistentId(null)}
      />
    );
  }

  return (
    <div>
      <PageHeader
        title="Assistenter"
        description="Hantera assistentprofiler och kompetenser"
        icon={UserCircle}
        actions={
          <>
            <Button variant="primary" icon={Plus} size="sm">
              Ny assistent
            </Button>
          </>
        }
      />

      <div className="p-8">
        {/* Search */}
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Sök assistent (namn eller e-post)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
        </div>

        {/* Assistenter list */}
        <div className="grid gap-4">
          {filteredAssistenter.map((assistent) => {
            const competencies = mockAssistentCompetencies.filter(c => c.assistentId === assistent.assistentId);
            const expiringCompetencies = competencies.filter(c => c.status === 'expiring_soon');
            const expiredCompetencies = competencies.filter(c => c.status === 'expired');

            return (
              <Card key={assistent.assistentId} padding="none">
                <div className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">
                          {assistent.fullName}
                        </h3>
                        <Badge variant={assistent.status === 'active' ? 'success' : 'gray'}>
                          {assistent.status === 'active' ? 'Aktiv' : assistent.status === 'on_leave' ? 'Tjänstledig' : 'Avslutad'}
                        </Badge>
                        {expiringCompetencies.length > 0 && (
                          <Badge variant="warning">
                            {expiringCompetencies.length} utgår snart
                          </Badge>
                        )}
                        {expiredCompetencies.length > 0 && (
                          <Badge variant="danger">
                            {expiredCompetencies.length} utgångna
                          </Badge>
                        )}
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                        <div>
                          <p className="text-xs text-gray-500 mb-1">Personnummer</p>
                          <p className="text-sm text-gray-900">{assistent.personnummer}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 mb-1">Kollektivavtal</p>
                          <p className="text-sm text-gray-900">{assistent.kollektivavtal}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 mb-1">Telefon</p>
                          <p className="text-sm text-gray-900">{assistent.phone}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 mb-1">Anställd sedan</p>
                          <p className="text-sm text-gray-900">
                            {assistent.employmentStartDate.toLocaleDateString('sv-SE')}
                          </p>
                        </div>
                      </div>

                      {/* Quick stats */}
                      <div className="flex gap-4 pt-4 border-t border-gray-200">
                        <div className="flex items-center gap-2 text-sm">
                          <Calendar className="w-4 h-4 text-primary-600" />
                          <span className="text-gray-600">
                            Kompetenser: <span className="font-medium text-gray-900">{competencies.length}</span>
                          </span>
                        </div>
                        {(expiringCompetencies.length > 0 || expiredCompetencies.length > 0) && (
                          <div className="flex items-center gap-2 text-sm">
                            <AlertCircle className="w-4 h-4 text-warning-600" />
                            <span className="text-gray-600">
                              Kräver uppmärksamhet
                            </span>
                          </div>
                        )}
                      </div>
                    </div>

                    <Button
                      variant="secondary"
                      size="sm"
                      icon={Eye}
                      onClick={() => setSelectedAssistentId(assistent.assistentId)}
                    >
                      Visa
                    </Button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {filteredAssistenter.length === 0 && (
          <Card>
            <div className="text-center py-12">
              <UserCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Inga assistenter hittades
              </h3>
              <p className="text-gray-500">
                {searchTerm ? 'Prova att söka med ett annat sökord' : 'Lägg till din första assistent för att komma igång'}
              </p>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
};
