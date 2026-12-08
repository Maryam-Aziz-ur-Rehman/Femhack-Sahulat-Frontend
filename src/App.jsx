import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { ProtectedRoute } from "./components/StateFeedback";
import { AuthProvider } from "./context/AuthContext";
import { LanguageProvider } from "./context/LanguageContext";
import { AboutPage } from "./pages/AboutPage";
import { AdminDashboard } from "./pages/AdminDashboard";
import { AuthPage } from "./pages/AuthPage";
import { BecomeProPage } from "./pages/BecomeProPage";
import { BoardSahulatPage } from "./pages/BoardSahulatPage";
import { BookingPage } from "./pages/BookingPage";
import { CustomerDashboard } from "./pages/CustomerDashboard";
import { FAQsPage } from "./pages/FAQsPage";
import { HomePage } from "./pages/HomePage";
import { ProviderDashboard } from "./pages/ProviderDashboard";
import { ProviderDetailPage } from "./pages/ProviderDetailPage";
import { ProvidersPage } from "./pages/ProvidersPage";
import { TrackPage } from "./pages/TrackPage";
import { AdminLoginPage } from "./pages/AdminLoginPage";
import { ADMIN_PATH } from "./config";
import { MotionLayer } from "./components/MotionLayer";
import { SahulatAssistant } from "./components/SahulatAssistant";


const PageFadeWrapper = ({ children }) => {
  const location = useLocation();
  return <AnimatePresence mode="wait">
      <motion.div
    key={location.pathname}
    initial={{ opacity: 0, y: 6 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
  >
        {children}
      </motion.div>
    </AnimatePresence>;
};
function AppRoutes() {
  return <PageFadeWrapper>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path={`/${ADMIN_PATH}`} element={<AdminLoginPage />} />
        <Route path="/login" element={<AuthPage mode="login" />} />
        <Route path="/register" element={<AuthPage mode="register" />} />
        <Route path="/providers" element={<ProvidersPage />} />
        <Route path="/providers/:id" element={<ProviderDetailPage />} />
        <Route path="/book/:providerId" element={<BookingPage />} />

        {
    /* New Pages: FAQs & Queries, Board & Document Sahulat, Become a Pro, About */
  }
        <Route path="/faqs" element={<FAQsPage />} />
        <Route path="/board-sahulat" element={<BoardSahulatPage />} />
        <Route path="/become-a-pro" element={<BecomeProPage />} />
        <Route path="/about" element={<AboutPage />} />

        <Route
    path="/dashboard/customer"
    element={<ProtectedRoute allowedRoles={["customer"]}>
              <CustomerDashboard />
            </ProtectedRoute>}
  />
        <Route
    path="/dashboard/provider"
    element={<ProtectedRoute allowedRoles={["provider"]}>
              <ProviderDashboard />
            </ProtectedRoute>}
  />
        <Route
    path="/dashboard/admin"
    element={<ProtectedRoute allowedRoles={["admin"]}>
              <AdminDashboard />
            </ProtectedRoute>}
  />

        <Route path="/track" element={<TrackPage />} />
        <Route path="/track/:trackingNumber" element={<TrackPage />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </PageFadeWrapper>;
}
export default function App() {
  return <LanguageProvider>
      <AuthProvider>
        <BrowserRouter>
          <MotionLayer />
          <AppRoutes />
          <SahulatAssistant />
        </BrowserRouter>
      </AuthProvider>
    </LanguageProvider>;
}
