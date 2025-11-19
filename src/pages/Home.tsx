import { PageHeader } from '../components/layout/PageHeader';
import { Card } from '../components/data/Card';
import { Home as HomeIcon, TrendingUp, AlertCircle, CheckCircle } from 'lucide-react';
import { mockBudgetProjections } from '../data';

export const HomePage = () => {
  const criticalBudgets = mockBudgetProjections.filter(b => b.status === 'red' || b.status === 'orange');
  const healthyBudgets = mockBudgetProjections.filter(b => b.status === 'green');

  return (
    <div>
      <PageHeader
        title="Översikt"
        description="FK Rapporteringssystem för personlig assistans"
        icon={HomeIcon}
      />

      <div className="p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card deboss>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-primary-50 flex items-center justify-center">
                <HomeIcon className="w-6 h-6 text-primary-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Aktiva brukare</p>
                <p className="text-2xl font-bold text-gray-900">5</p>
              </div>
            </div>
          </Card>

          <Card deboss>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-success-50 flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-success-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Budget OK</p>
                <p className="text-2xl font-bold text-gray-900">{healthyBudgets.length}</p>
              </div>
            </div>
          </Card>

          <Card deboss>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-warning-50 flex items-center justify-center">
                <AlertCircle className="w-6 h-6 text-warning-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Kräver uppmärksamhet</p>
                <p className="text-2xl font-bold text-gray-900">{criticalBudgets.length}</p>
              </div>
            </div>
          </Card>

          <Card deboss>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-primary-50 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-primary-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Aktiva assistenter</p>
                <p className="text-2xl font-bold text-gray-900">8</p>
              </div>
            </div>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Budget varningar
            </h2>
            <div className="space-y-3">
              {criticalBudgets.map((budget) => (
                <div
                  key={budget.brukareId}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                >
                  <div>
                    <p className="font-medium text-gray-900">{budget.brukareNamn}</p>
                    <p className="text-sm text-gray-500">
                      {budget.usagePercentage}% av budget använd
                    </p>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                    budget.status === 'red'
                      ? 'bg-danger-100 text-danger-800'
                      : 'bg-warning-100 text-warning-800'
                  }`}>
                    {budget.status === 'red' ? 'Kritisk' : 'Varning'}
                  </div>
                </div>
              ))}
              {criticalBudgets.length === 0 && (
                <p className="text-center text-gray-500 py-8">Inga budgetvarningar</p>
              )}
            </div>
          </Card>

          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Snabbåtkomst
            </h2>
            <div className="space-y-2">
              <a
                href="/schedule"
                className="block p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <p className="font-medium text-gray-900">Schema</p>
                <p className="text-sm text-gray-500">Hantera pass och schemaläggning</p>
              </a>
              <a
                href="/budget"
                className="block p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <p className="font-medium text-gray-900">Budget</p>
                <p className="text-sm text-gray-500">Se 6-månaders budgetprojektioner</p>
              </a>
              <a
                href="/brukare"
                className="block p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <p className="font-medium text-gray-900">Brukare</p>
                <p className="text-sm text-gray-500">Hantera brukarprofiler och beslut</p>
              </a>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
