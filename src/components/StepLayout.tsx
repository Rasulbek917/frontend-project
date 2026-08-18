import { useNavigate } from "react-router-dom";
import { ReactNode } from "react";

export default function StepLayout({
  title,
  children,
  onBack,
}: {
  title: string;
  children: ReactNode;
  onBack?: () => void;
}) {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen flex flex-col">
      <div className="px-4 pt-4 pb-2 flex items-center gap-3">
        <button
          onClick={onBack ?? (() => navigate(-1))}
          className="w-9 h-9 rounded-full bg-brand-50 flex items-center justify-center text-char/70"
        >
          ←
        </button>
        <h1 className="font-display font-semibold text-lg">{title}</h1>
      </div>
      <div className="flex-1 px-4 pb-6">{children}</div>
    </div>
  );
}
