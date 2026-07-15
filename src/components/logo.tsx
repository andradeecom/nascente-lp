export function Logo({ size = 34 }: { size?: number }) {
  return (
    <span
      className="flex items-center justify-center rounded-[9px] shadow-[0_3px_8px_rgba(20,50,25,0.28)]"
      style={{
        width: size,
        height: size,
        background:
          "radial-gradient(circle at 35% 28%, var(--color-brand-mid), var(--color-brand-deep))",
      }}
      aria-hidden
    >
      <span
        className="font-serif-alt font-semibold text-cream"
        style={{ fontSize: size * 0.65, transform: "translateY(-1px)" }}
      >
        N
      </span>
    </span>
  );
}

export function Wordmark({ size = 34 }: { size?: number }) {
  return (
    <span className="flex items-center gap-[11px]">
      <Logo size={size} />
      <span className="font-serif-alt text-[21px] font-semibold tracking-[-0.2px] text-text-primary">
        Nascente
      </span>
    </span>
  );
}
