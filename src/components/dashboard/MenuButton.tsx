type MenuButtonProps = {
  active: boolean;
  label: string;
  onClick: () => void;
};

export function MenuButton({ active, label, onClick }: MenuButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`w-full rounded-sm border px-3 py-2 text-left text-xs font-bold uppercase tracking-[0.1em] transition-colors ${
        active
          ? "border-[var(--zap-blue)] bg-[var(--zap-blue)] text-[var(--zap-white)] shadow-sm"
          : "border-zinc-300 bg-[var(--zap-white)] text-[var(--zap-blue)] hover:bg-[var(--zap-blue)] hover:text-[var(--zap-white)] shadow-sm"
      }`}
    >
      {label}
    </button>
  );
}
