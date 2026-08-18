import React from "react";
import ReactDOM from "react-dom/client";
import { HashRouter } from "react-router-dom";
import App from "./App";
import "./index.css";

// Telegram Mini App'ni to'liq ekranga kengaytiramiz va Telegramdan tashqariga
// chiqmasligi uchun HashRouter ishlatamiz (talab: "Mini App Telegramdan tashqariga chiqmasin")
const tg = (window as any).Telegram?.WebApp;
tg?.ready();
tg?.expand();
tg?.setHeaderColor?.("#FFF8F2");
tg?.setBackgroundColor?.("#FFF8F2");
tg?.disableVerticalSwipes?.();

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </React.StrictMode>
);
