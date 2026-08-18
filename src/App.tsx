import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import { authenticateWithTelegram } from "./lib/api";
import HomePage from "./pages/HomePage";
import OrderSummaryPage from "./pages/OrderSummaryPage";
import PaymentMethodPage from "./pages/PaymentMethodPage";
import LocationPage from "./pages/LocationPage";
import PhonePage from "./pages/PhonePage";
import NameFormPage from "./pages/NameFormPage";
import FinalConfirmPage from "./pages/FinalConfirmPage";
import OrderStatusPage from "./pages/OrderStatusPage";
import RatingPage from "./pages/RatingPage";

export default function App() {
  const [ready, setReady] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    authenticateWithTelegram()
      .then(() => {
        console.log("TELEGRAM AUTH: OK");
        setReady(true);
      })
      .catch((e) => {
        console.error("AUTH ERROR:", e);
        setAuthError(
          e instanceof Error
            ? e.message
            : "Autentifikatsiya xatosi"
        );
        setReady(true);
      });
  }, []);

  if (!ready) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="animate-pulse text-brand-500 font-display text-xl">707 GAMBURGER</div>
      </div>
    );
  }

  if (authError) {
    return (
      <div className="h-screen flex items-center justify-center px-6 text-center">
        <p className="text-char/70">{authError}</p>
      </div>
    );
  }

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/order-summary/:orderId" element={<OrderSummaryPage />} />
      <Route path="/payment/:orderId" element={<PaymentMethodPage />} />
      <Route path="/location/:orderId" element={<LocationPage />} />
      <Route path="/phone/:orderId" element={<PhonePage />} />
      <Route path="/name/:orderId" element={<NameFormPage />} />
      <Route path="/final/:orderId" element={<FinalConfirmPage />} />
      <Route path="/status/:orderId" element={<OrderStatusPage />} />
      <Route path="/rating/:orderId" element={<RatingPage />} />
    </Routes>
  );
}
