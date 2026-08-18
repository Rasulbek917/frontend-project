import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../lib/api";
import StepLayout from "../components/StepLayout";

export default function NameFormPage() {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit() {
    setBusy(true);
    setError(null);
    try {
      const phone = localStorage.getItem(`707_phone_${orderId}`) ?? "";
      await api(`/orders/${orderId}/contact`, {
        method: "POST",
        body: JSON.stringify({ phone, firstName, lastName }),
      });
      navigate(`/final/${orderId}`);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <StepLayout title="👤 MA'LUMOTLARINGIZ">
      {error && <p className="text-red-500 text-sm mb-3">{error}</p>}
      <div className="space-y-3">
        <input
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          placeholder="Ism"
          className="w-full bg-white rounded-xl py-3 px-4 text-sm shadow-sm shadow-brand-900/5 outline-none focus:ring-2 focus:ring-brand-400"
        />
        <input
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
          placeholder="Familiya"
          className="w-full bg-white rounded-xl py-3 px-4 text-sm shadow-sm shadow-brand-900/5 outline-none focus:ring-2 focus:ring-brand-400"
        />
      </div>
      <button
        disabled={busy || !firstName.trim() || !lastName.trim()}
        onClick={submit}
        className="w-full bg-brand-500 text-white rounded-xl2 py-4 font-semibold mt-6 disabled:opacity-40 active:scale-[0.98] transition-transform"
      >
        Davom etish
      </button>
    </StepLayout>
  );
}
