import { useState } from 'react';
import { PageHeader } from '../../components/layout/PageHeader';
import { Card } from '../../components/data/Card';
import { Badge } from '../../components/feedback/Badge';
import { Button } from '../../components/forms/Button';
import { Users, Plus, Search, Eye, FileText, TrendingUp } from 'lucide-react';
import { mockBrukare, mockBeslut, mockBudgetProjections } from '../../data';
import { BrukareDetail } from './BrukareDetail';

export const BrukarePage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBrukareId, setSelectedBrukareId] = useState<string | null>(null);

  const filteredBrukare = mockBrukare.filter(brukare =>
    `${brukare.fornamn} ${brukare.efternamn}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
    brukare.personnummer.includes(searchTerm)
  );

  if (selectedBrukareId) {
    return (
      <BrukareDetail
        brukareId={selectedBrukareId}
        onBack={() => setSelectedBrukareId(null)}
      />
    );
  }

  return (
    <div>
      <PageHeader
        title="Brukare"
        description="Hantera brukarprofiler och genomförandeplaner"
        icon={Users}
        actions={
          <>
            <Button variant="primary" icon={Plus} size="sm">
              Ny brukare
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
              placeholder="Sök brukare (namn eller personnummer)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
        </div>

        {/* Brukare list */}
        <div className="grid gap-4">
          {filteredBrukare.map((brukare) => {
            const beslut = mockBeslut.find(b => b.brukareId === brukare.brukareId && b.status === 'active');
            const budget = mockBudgetProjections.find(b => b.brukareId === brukare.brukareId);

            return (
              <Card key={brukare.brukareId} padding="none">
                <div className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">
                          {brukare.fornamn} {brukare.efternamn}
                          {brukare.preferredName && brukare.preferredName !== brukare.fornamn && (
                            <span className="text-gray-500 ml-2">({brukare.preferredName})</span>
                          )}
                        </h3>
                        <Badge variant={brukare.status === 'active' ? 'success' : 'gray'}>
                          {brukare.status === 'active' ? 'Aktiv' : 'Inaktiv'}
                        </Badge>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                        <div>
                          <p className="text-xs text-gray-500 mb-1">Personnummer</p>
                          <p className="text-sm text-gray-900">XXXXXX-XXXX</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 mb-1">Täckning</p>
                          <p className="text-sm text-gray-900">
                            {brukare.coverageType === '24_7' ? '24/7' : 'Dagtid'}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 mb-1">Telefon</p>
                          <p className="text-sm text-gray-900">{brukare.phone}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 mb-1">Stad</p>
                          <p className="text-sm text-gray-900">{brukare.city}</p>
                        </div>
                      </div>

                      {/* Quick stats */}
                      <div className="flex gap-4 pt-4 border-t border-gray-200">
                        {beslut && (
                          <div className="flex items-center gap-2 text-sm">
                            <FileText className="w-4 h-4 text-primary-600" />
                            <span className="text-gray-600">
                              Beslut: <span className="font-medium text-gray-900">{beslut.timmarPerVecka} h/v</span>
                            </span>
                          </div>
                        )}
                        {budget && (
                          <div className="flex items-center gap-2 text-sm">
                            <TrendingUp className="w-4 h-4 text-primary-600" />
                            <span className="text-gray-600">
                              Budget: <span className={`font-medium ${
                                budget.status === 'green' ? 'text-success-600' :
                                budget.status === 'yellow' ? 'text-warning-600' :
                                budget.status === 'orange' ? 'text-warning-600' :
                                'text-danger-600'
                              }`}>
                                {budget.usagePercentage.toFixed(1)}%
                              </span>
                            </span>
                          </div>
                        )}
                      </div>
                    </div>

                    <Button
                      variant="secondary"
                      size="sm"
                      icon={Eye}
                      onClick={() => setSelectedBrukareId(brukare.brukareId)}
                    >
                      Visa
                    </Button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {filteredBrukare.length === 0 && (
          <Card>
            <div className="text-center py-12">
              <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Inga brukare hittades
              </h3>
              <p className="text-gray-500">
                {searchTerm ? 'Prova att söka med ett annat sökord' : 'Lägg till din första brukare för att komma igång'}
              </p>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
};
