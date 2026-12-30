import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { AppProvider } from './context/AppContext.jsx'
import { doctorConfig } from './modules/doctor/index.js'
import { workerConfig } from './modules/worker/index.js'
import { nutritionistConfig } from './modules/nutritionist/index.js'
import MainLayout from './components/layout/MainLayout.jsx'
import DashboardLayout from './components/layout/DashboardLayout.jsx'
import AIAssistant from './components/assistant/AIAssistant.jsx'
import ErrorBoundary from './components/layout/ErrorBoundary.jsx'
import Home from './pages/Home.jsx'
import Explore from './pages/Explore.jsx'
import ProviderProfile from './pages/ProviderProfile.jsx'
import Login from './pages/Login.jsx'
import NotFound from './pages/NotFound.jsx'
import Overview from './pages/dashboard/Overview.jsx'
import Messages from './pages/dashboard/Messages.jsx'
import Orders from './pages/dashboard/Orders.jsx'
import OrderDetail from './pages/dashboard/OrderDetail.jsx'
import Payments from './pages/dashboard/Payments.jsx'
import Saved from './pages/dashboard/Saved.jsx'
import Settings from './pages/dashboard/Settings.jsx'

const modules = [doctorConfig, workerConfig, nutritionistConfig]

// Scrolls to top on page change and resets the error screen when the user navigates away.
function PageShell({ children }) {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return <ErrorBoundary resetKey={pathname}>{children}</ErrorBoundary>
}

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <PageShell>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/explore" element={<Explore />} />
            {modules.map((m) => (
              <Route key={m.key} path={m.path} element={<Explore key={m.key} category={m.key} />} />
            ))}
            <Route path="/provider/:id" element={<ProviderProfile />} />
            <Route path="*" element={<NotFound />} />
          </Route>
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<Overview />} />
            <Route path="messages" element={<Messages />} />
            <Route path="messages/:convoId" element={<Messages />} />
            <Route path="orders" element={<Orders />} />
            <Route path="orders/:orderId" element={<OrderDetail />} />
            <Route path="payments" element={<Payments />} />
            <Route path="saved" element={<Saved />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        </Routes>
        <AIAssistant />
        </PageShell>
      </AppProvider>
    </BrowserRouter>
  )
}
