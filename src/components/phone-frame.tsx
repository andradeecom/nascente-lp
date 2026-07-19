import Image from "next/image";

interface PhoneFrameProps {
  /** Path under /public. When absent, a styled empty slot is shown. */
  src?: string;
  alt: string;
  width?: number;
  priority?: boolean;
}

/**
 * iPhone-style frame that holds an app screenshot.
 * Drop a WebP at the given /public path (e.g. /images/phone-home.webp,
 * ideally ~1080x2220 / 9:19.5) and it renders inside the bezel.
 * Until then it shows a labelled placeholder slot.
 */
export function PhoneFrame({ src, alt, width = 330, priority }: PhoneFrameProps) {
  const height = Math.round(width * (690 / 330));

  return (
    <div
      className="relative overflow-hidden rounded-[46px] border-[10px] border-[#141414] bg-[#141414] shadow-[0_30px_60px_-20px_rgba(20,40,25,0.35)]"
      style={{ width, height }}
    >
      {/* notch */}
      <div className="pointer-events-none absolute left-1/2 top-2 z-10 h-6 w-28 -translate-x-1/2 rounded-full bg-[#141414]" />
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={`${width}px`}
          className="object-cover"
          priority={priority}
          unoptimized
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-b from-muted to-accent-tint px-6 text-center">
          <span className="font-serif text-2xl text-primary">Nascente</span>
          <span className="text-sm text-text-tertiary">{alt}</span>
        </div>
      )}
    </div>
  );
}
