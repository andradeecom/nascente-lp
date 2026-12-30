export function Logo({ size = 34, dark = false }: { size?: number; dark?: boolean }) {
  return (
    <img
      src={dark ? "/images/nascente-mark-dark.svg" : "/images/nascente-mark.svg"}
      width={size}
      height={size}
      alt=""
      aria-hidden="true"
    />
  );
}

export function Wordmark({ size = 34 }: { size?: number }) {
  return (
    <span className="lp-wordmark">
      <Logo size={size} />
      <span>Nascente</span>
    </span>
  );
}
