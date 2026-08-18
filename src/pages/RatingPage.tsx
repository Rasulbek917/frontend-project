import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../lib/api";

export default function RatingPage() {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [showComment, setShowComment] = useState(false);
  const [done, setDone] = useState(false);

  async function submit(skipComment = false) {
    await api(`/orders/${orderId}/review`, {
      method: "POST",
      body: JSON.stringify({ rating, comment: skipComment ? undefined : comment || undefined }),
    });
    setDone(true);
  }

  if (done) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
        <div className="text-5xl mb-4">🎉</div>
        <p className="font-semibold text-lg mb-6">Rahmat! Yoqimli ishtaha bo'lsin 🍔</p>
        <button onClick={() => navigate("/")} className="bg-brand-500 text-white rounded-xl2 px-6 py-3 font-semibold">
          Bosh sahifaga
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
      <div className="text-4xl mb-2">✅</div>
      <h1 className="font-display font-bold text-xl mb-1">Buyurtma bajarildi!</h1>
      <p className="text-char/50 text-sm mb-8">⭐ BUYURTMANI BAHOLANG</p>

      <div className="flex gap-2 mb-8">
        {[1, 2, 3, 4, 5].map((n) => (
          <button key={n} onClick={() => setRating(n)} className="text-3xl">
            {n <= rating ? "⭐" : "☆"}
          </button>
        ))}
      </div>

      {rating > 0 && !showComment && (
        <div className="w-full space-y-3">
          <button
            onClick={() => setShowComment(true)}
            className="w-full bg-white text-char rounded-xl2 py-4 font-semibold shadow-sm shadow-brand-900/5"
          >
            💬 Izoh qoldirish
          </button>
          <button onClick={() => submit(true)} className="w-full text-char/40 py-2 text-sm">
            ➡️ O'tkazib yuborish
          </button>
        </div>
      )}

      {showComment && (
        <div className="w-full space-y-3">
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Fikringiz..."
            rows={3}
            className="w-full bg-white rounded-xl p-4 text-sm outline-none shadow-sm shadow-brand-900/5"
          />
          <button
            onClick={() => submit(false)}
            className="w-full bg-brand-500 text-white rounded-xl2 py-4 font-semibold"
          >
            Yuborish
          </button>
        </div>
      )}
    </div>
  );
}
