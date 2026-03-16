import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import IntegrationsPage from './routes/IntegrationsPage';
import ImportInboxPage from './routes/ImportInboxPage';
import AccountingMappingPage from './routes/AccountingMappingPage';
import WeeklyDonationsReportPage from './routes/WeeklyDonationsReportPage';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Navigate replace to="/integrations" />} />
        <Route path="/integrations" element={<IntegrationsPage />} />
        <Route path="/import-inbox" element={<ImportInboxPage />} />
        <Route path="/accounting-mapping" element={<AccountingMappingPage />} />
        <Route path="/reports/weekly-donations" element={<WeeklyDonationsReportPage />} />
      </Route>
    </Routes>
  );
}
