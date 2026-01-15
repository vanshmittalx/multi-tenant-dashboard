import { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { AppLayout } from './layouts/AppLayout';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Login } from './pages/Login';

// Lazy loading for feature modules
const Leads = lazy(() => import('./pages/Leads'));
const CallLogs = lazy(() => import('./pages/CallLogs'));

const LoadingFallback = () => <div className="p-8 text-center">Loading...</div>;

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          
          <Route element={<ProtectedRoute />}>
             <Route element={<AppLayout />}>
                <Route path="/leads" element={
                    <Suspense fallback={<LoadingFallback />}>
                        <Leads />
                    </Suspense>
                } />
                <Route path="/call-logs" element={
                    <Suspense fallback={<LoadingFallback />}>
                        <CallLogs />
                    </Suspense>
                } />
                <Route path="/" element={<Navigate to="/leads" replace />} />
             </Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
