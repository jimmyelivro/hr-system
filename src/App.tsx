import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MainLayout } from './components/layout/MainLayout';

// Page imports - will create these
import { HomePage } from './pages/Home';
import { SchedulePage } from './pages/Schedule/SchedulePage';
import { GrundschemaPage } from './pages/Grundschema/GrundschemaPage';
import { BeslutPage } from './pages/Beslut/BeslutPage';
import { BudgetPage } from './pages/BudgetDashboard/BudgetPage';
import { BrukarePage } from './pages/Brukare/BrukarePage';
import { AssistenterPage } from './pages/Assistenter/AssistenterPage';
import { CompliancePage } from './pages/Compliance/CompliancePage';
import { RateTablesPage } from './pages/Organization/RateTables/RateTablesPage';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      refetchOnWindowFocus: false,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<HomePage />} />
            <Route path="schedule" element={<SchedulePage />} />
            <Route path="grundschema" element={<GrundschemaPage />} />
            <Route path="beslut" element={<BeslutPage />} />
            <Route path="budget" element={<BudgetPage />} />
            <Route path="brukare" element={<BrukarePage />} />
            <Route path="assistenter" element={<AssistenterPage />} />
            <Route path="compliance" element={<CompliancePage />} />
            <Route path="organization">
              <Route path="rate-tables" element={<RateTablesPage />} />
            </Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
