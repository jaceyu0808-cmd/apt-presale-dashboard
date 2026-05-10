import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { DashboardLayout } from './components/DashboardLayout';
import { VolumeChart } from './components/VolumeChart';
import { CompetitionList } from './components/CompetitionList';
import { PolicySummary } from './components/PolicySummary';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <DashboardLayout>
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-6">
          <div className="xl:col-span-2 order-2 xl:order-1">
            <VolumeChart />
          </div>
          <div className="xl:col-span-1 order-1 xl:order-2">
            <CompetitionList />
          </div>
        </div>
        <div className="w-full order-3">
          <PolicySummary />
        </div>
      </DashboardLayout>
    </QueryClientProvider>
  );
}

export default App;
