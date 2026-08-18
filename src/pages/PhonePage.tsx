import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../lib/api";
import StepLayout from "../components/StepLayout";

export default function PhonePage() {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [manualPhone, setManualPhone] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function savePhoneAndContinue(phone: string) {
    setBusy(true);
    setError(null);
    try {
      // Telefon shu bosqichda saqlanadi, ism/familiya keyingi bosqichda to'ldiriladi —
      // shu sabab hozircha bo'sh string bilan yuboramiz, keyingi sahifa to'liq PATCH qiladi
      localStorage.setItem(`707_phone_${orderId}`, phone);
      navigate(`/name/${orderId}`);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }

  function requestTelegramContact() {
    const tg = (window as any).Telegram?.WebApp;
    if (tg?.requestContact) {
      tg.requestContact((shared: boolean, contact?: any) => {
        const phone = contact?.responseUnsafe?.contact?.phone_number ?? contact?.contact?.phone_number;
        if (shared && phone) savePhoneAndContinue(phone);
        else setError("Telefon raqami yuborilmadi.");
      });
    } else {
      setError("Telegram kontakt funksiyasi mavjud emas — qo'lda kiriting.");
    }
  }

  return (
    <StepLayout title="📞 TELEFON RAQAMINGIZ">
      <p className="text-char/60 text-sm mb-6">Kuryer bog'lanishi uchun telefon raqamingiz kerak.</p>
      {error && <p className="text-red-500 text-sm mb-3">{error}</p>}

      <button
        disabled={busy}
        onClick={requestTelegramContact}
        className="w-full bg-brand-500 text-white rounded-xl2 py-4 font-semibold active:scale-[0.98] transition-transform disabled:opacity-50 mb-4"
      >
        📞 Telegramdan yuborish
      </button>

      <div className="flex items-center gap-2 text-char/30 text-xs mb-4">
        <div className="flex-1 h-px bg-brand-100" /> yoki <div className="flex-1 h-px bg-brand-100" />
      </div>

      <input
        value={manualPhone}
        onChange={(e) => setManualPhone(e.target.value)}
        placeholder="+998 90 123 45 67"
        className="w-full bg-white rounded-xl py-3 px-4 text-sm shadow-sm shadow-brand-900/5 outline-none focus:ring-2 focus:ring-brand-400 mb-3"
      />
      <button
        disabled={busy || manualPhone.trim().length < 7}
        onClick={() => savePhoneAndContinue(manualPhone.trim())}
        className="w-full bg-char text-white rounded-xl2 py-4 font-semibold disabled:opacity-40"
      >
        Davom etish
      </button>
    </StepLayout>
  );
}
