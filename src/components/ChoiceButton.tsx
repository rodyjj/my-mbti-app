interface ChoiceButtonProps {
  label: string;
  text: string;
  onClick: () => void;
  disabled?: boolean;
}

export function ChoiceButton({
  label,
  text,
  onClick,
  disabled,
}: ChoiceButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="group flex w-full items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-5 text-left shadow-lg backdrop-blur-xl transition-all hover:scale-[1.03] hover:border-cyan-400/40 hover:bg-white/10 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50"
    >
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-cyan-400 text-xs font-bold text-white">
        {label}
      </span>
      <span className="text-sm leading-relaxed text-slate-100 sm:text-base">
        {text}
      </span>
    </button>
  );
}
