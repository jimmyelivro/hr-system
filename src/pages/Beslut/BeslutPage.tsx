import { useState } from 'react';
import { PageHeader } from '../../components/layout/PageHeader';
import { Card } from '../../components/data/Card';
import { Badge } from '../../components/feedback/Badge';
import { Button } from '../../components/forms/Button';
import { FileText, Plus, Search, Eye, Calendar, Clock, History } from 'lucide-react';
import { mockBeslut, mockBrukare } from '../../data';
import { BeslutDetail } from './BeslutDetail';

export const BeslutPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'expired' | 'upcoming'>('all');
  const [selectedBeslutId, setSelectedBeslutId] = useState<string | null>(null);

  const filteredBeslut = mockBeslut.filter(beslut => {
    const brukare = mockBrukare.find(b => b.brukareId === beslut.brukareId);
    const matchesSearch = searchTerm === '' ||
      beslut.beslutsnummer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      brukare?.fornamn.toLowerCase().includes(searchTerm.toLowerCase()) ||
      brukare?.efternamn.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesFilter = filterStatus === 'all' || beslut.status === filterStatus;

    return matchesSearch && matchesFilter;
  });

  if (selectedBeslutId) {
    return (
      <BeslutDetail
        beslutId={selectedBeslutId}
        onBack={() => setSelectedBeslutId(null)}
      />
    );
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
        title="LSS Beslut"
        description="Hantera FK-beslut och 6-månadersperioder"
        icon={FileText}
        actions={
          <>
            <Button variant="primary" icon={Plus} size="sm">
              Nytt beslut
            </Button>
          </>
        }
      />

      <div className="p-8">
        {/* Search and Filters */}
        <div className="mb-6 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Sök beslut (beslutsnummer eller brukare)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setFilterStatus('all')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filterStatus === 'all'
                  ? 'bg-primary-100 text-primary-700'
                  : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
              }`}
            >
              Alla ({mockBeslut.length})
            </button>
            <button
              onClick={() => setFilterStatus('active')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filterStatus === 'active'
                  ? 'bg-success-100 text-success-700'
                  : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
              }`}
            >
              Aktiva ({mockBeslut.filter(b => b.status === 'active').length})
            </button>
            <button
              onClick={() => setFilterStatus('upcoming')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filterStatus === 'upcoming'
                  ? 'bg-primary-100 text-primary-700'
                  : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
              }`}
            >
              Kommande ({mockBeslut.filter(b => b.status === 'upcoming').length})
            </button>
            <button
              onClick={() => setFilterStatus('expired')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filterStatus === 'expired'
                  ? 'bg-gray-200 text-gray-700'
                  : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
              }`}
            >
              Utgångna ({mockBeslut.filter(b => b.status === 'expired').length})
            </button>
          </div>
        </div>

        {/* Beslut list */}
        <div className="space-y-4">
          {filteredBeslut.map((beslut) => {
            const brukare = mockBrukare.find(b => b.brukareId === beslut.brukareId);

            return (
              <Card key={beslut.beslutId} padding="none">
                <div className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">
                          {brukare ? `${brukare.fornamn} ${brukare.efternamn}` : 'Okänd brukare'}
                        </h3>
                        {getStatusBadge(beslut.status)}
                        {beslut.version > 1 && (
                          <Badge variant="info">v{beslut.version}</Badge>
                        )}
                      </div>

                      <p className="text-sm text-gray-600 mb-4">
                        Beslutsnummer: <span className="font-medium">{beslut.beslutsnummer}</span>
                      </p>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                        <div>
                          <p className="text-xs text-gray-500 mb-1">Godkända timmar/vecka</p>
                          <p className="text-lg font-semibold text-gray-900">{beslut.timmarPerVecka} h</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 mb-1">Giltighetstid</p>
                          <div className="flex items-center gap-1 text-sm text-gray-900">
                            <Calendar className="w-4 h-4" />
                            <span>
                              {beslut.giltigFran.toLocaleDateString('sv-SE', { month: 'short', year: 'numeric' })} - {beslut.giltigTill.toLocaleDateString('sv-SE', { month: 'short', year: 'numeric' })}
                            </span>
                          </div>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 mb-1">Aktuell 6-månaders period</p>
                          <div className="flex items-center gap-1 text-sm text-gray-900">
                            <Clock className="w-4 h-4" />
                            <span>{beslut.daysRemaining} dagar kvar</span>
                          </div>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 mb-1">Typ</p>
                          <p className="text-sm text-gray-900">
                            {beslut.requires24_7Coverage ? '24/7' : 'Dagtid'}
                          </p>
                        </div>
                      </div>

                      {/* Shift type breakdown */}
                      {(beslut.aktivTidHours || beslut.vantetidHours || beslut.beredskapstidHours) && (
                        <div className="pt-4 border-t border-gray-200">
                          <p className="text-xs text-gray-500 mb-2">Timfördelning per typ</p>
                          <div className="flex gap-4 text-sm">
                            {beslut.aktivTidHours && (
                              <div>
                                <span className="text-gray-600">Aktiv tid:</span>{' '}
                                <span className="font-medium text-gray-900">{beslut.aktivTidHours}h</span>
                              </div>
                            )}
                            {beslut.vantetidHours && (
                              <div>
                                <span className="text-gray-600">Väntetid:</span>{' '}
                                <span className="font-medium text-gray-900">{beslut.vantetidHours}h</span>
                              </div>
                            )}
                            {beslut.beredskapstidHours && (
                              <div>
                                <span className="text-gray-600">Beredskapstid:</span>{' '}
                                <span className="font-medium text-gray-900">{beslut.beredskapstidHours}h</span>
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="flex gap-2">
                      {beslut.version > 1 && (
                        <Button variant="ghost" size="sm" icon={History}>
                          Historik
                        </Button>
                      )}
                      <Button
                        variant="secondary"
                        size="sm"
                        icon={Eye}
                        onClick={() => setSelectedBeslutId(beslut.beslutId)}
                      >
                        Visa
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {filteredBeslut.length === 0 && (
          <Card>
            <div className="text-center py-12">
              <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Inga beslut hittades
              </h3>
              <p className="text-gray-500">
                {searchTerm || filterStatus !== 'all' ? 'Prova att ändra filter eller sökord' : 'Lägg till ett beslut för att komma igång'}
              </p>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
};
