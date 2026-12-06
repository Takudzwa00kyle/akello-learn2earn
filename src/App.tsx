import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Toaster } from 'sonner'
import { AppProvider } from './context/AppContext'
import AppLayout from './components/layout/AppLayout'
import AISkill from './pages/AISkill'
import Dashboard from './pages/Dashboard'
import NotFound from './pages/NotFound'
import PaymentSuccess from './pages/PaymentSuccess'
import TaskDetails from './pages/TaskDeatilsPages'

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Toaster
          position="bottom-right"
          duration={3000}
          visibleToasts={1}
          mobileOffset={{ bottom: 78, right: 12 }}
          richColors
        />
        <Routes>
          <Route element={<AppLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="assessment" element={<AISkill />} />
            <Route path="task/excel-data-entry" element={<TaskDetails />} />
            <Route path="payment-success" element={<PaymentSuccess />} />
            <Route path="not-found" element={<NotFound />} />
            <Route path="*" element={<Navigate to="/not-found" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
  )
}

export default App
