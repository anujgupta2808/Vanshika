import { HashRouter } from 'react-router-dom';
import { Toaster } from 'sonner';
import { AuthProvider } from './context/AuthContext';
import { HospitalProvider } from './context/HospitalContext';
import AppRoutes from './routes/AppRoutes';

export default function App() {
  return (
    <HashRouter>
      <AuthProvider>
        <HospitalProvider>
          <AppRoutes />
          <Toaster
            position="top-right"
            richColors
            toastOptions={{
              style: {
                borderRadius: '16px',
                border: '1px solid #E5EEEC',
              },
            }}
          />
        </HospitalProvider>
      </AuthProvider>
    </HashRouter>
  );
}
