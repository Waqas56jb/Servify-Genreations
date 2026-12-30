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
import ProLayout from './portal/ProLayout.jsx'
import Join from './portal/pages/Join.jsx'
import Onboarding from './portal/pages/Onboarding.jsx'
import ProOverview from './portal/pages/ProOverview.jsx'
import ProRequests from './portal/pages/ProRequests.jsx'
import ProOrders from './portal/pages/ProOrders.jsx'
import ProOrderDetail from './portal/pages/ProOrderDetail.jsx'
import ProEarnings from './portal/pages/ProEarnings.jsx'
import ProReviews from './portal/pages/ProReviews.jsx'
import ProProfile from './portal/pages/ProProfile.jsx'
import ProSettings from './portal/pages/ProSettings.jsx'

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

          {/* Provider portal: doctors, home helpers and nutritionists */}
          <Route path="/pro/join" element={<Join />} />
          <Route path="/pro/onboarding" element={<Onboarding />} />
          <Route path="/pro" element={<ProLayout />}>
            <Route index element={<ProOverview />} />
            <Route path="requests" element={<ProRequests />} />
            <Route path="requests/:convoId" element={<ProRequests />} />
            <Route path="orders" element={<ProOrders />} />
            <Route path="orders/:orderId" element={<ProOrderDetail />} />
            <Route path="earnings" element={<ProEarnings />} />
            <Route path="reviews" element={<ProReviews />} />
            <Route path="profile" element={<ProProfile />} />
            <Route path="settings" element={<ProSettings />} />
          </Route>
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
