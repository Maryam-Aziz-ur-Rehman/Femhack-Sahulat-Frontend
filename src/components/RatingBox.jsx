import { useState } from "react";
import { Star } from "lucide-react";
import { sahulatApi } from "../services/api";

// Customer rates a Completed booking once (1-5 stars + optional comment).
export const RatingBox = ({ booking, onDone }) => {
  const [stars, setStars] = useState(0);
  const [hover, setHover] = useState(0);
  const [comment, setComment] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);

  if (booking.rating) {
    return <p className="flex items-center gap-1 text-xs font-bold text-[#0A2E1F]">
        You rated:
        {[1, 2, 3, 4, 5].map((n) => <Star key={n} className="w-4 h-4" fill={n <= booking.rating ? "#FFC857" : "none"} stroke="#FFC857" />)}
      </p>;
  }
  const submit = async () => {
    if (!stars) return setError("Please choose 1 to 5 stars.");
    setBusy(true);
    setError(null);
    try {
      onDone(await sahulatApi.rateBooking(booking.id, stars, comment));
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  };
  return <div className="p-4 rounded-2xl bg-[#FFC857]/15 border border-[#FFC857]/50 space-y-2">
      <p className="text-xs font-bold text-[#0A2E1F]">How was {booking.providerName}?</p>
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((n) => <button key={n} type="button" aria-label={`${n} stars`} onMouseEnter={() => setHover(n)} onMouseLeave={() => setHover(0)} onClick={() => setStars(n)} className="cursor-pointer">
            <Star className="w-7 h-7 transition-transform hover:scale-110" fill={n <= (hover || stars) ? "#FFC857" : "none"} stroke="#E0A800" />
          </button>)}
      </div>
      <textarea value={comment} onChange={(e) => setComment(e.target.value)} rows={2} maxLength={500} placeholder="Write a short review (optional)" className="neu-input w-full rounded-2xl px-3 py-2 text-xs text-[#0A2E1F]" />
      {error && <p className="text-xs text-red-700">{error}</p>}
      <button type="button" disabled={busy} onClick={submit} className="btn-saffron px-4 py-2 rounded-full text-xs font-bold cursor-pointer disabled:opacity-60">
        {busy ? "Sending..." : "Submit rating"}
      </button>
    </div>;
};
