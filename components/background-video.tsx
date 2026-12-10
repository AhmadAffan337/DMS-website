import Image from "next/image";
import { cx } from "./ui";

/**
 * Decorative, muted, looping video that fills its (relatively positioned) parent.
 * Visitors who prefer reduced motion see the poster still instead.
 */
export function BackgroundVideo({
  src,
  poster,
  priority = false,
  className,
}: {
  /** Path under /public, e.g. "/videos/home-hero.mp4". */
  src: string;
  /** Optional still frame shown while loading and for reduced-motion visitors. */
  poster?: string;
  /** Preload the poster (use for above-the-fold heroes). */
  priority?: boolean;
  className?: string;
}) {
  return (
    <div aria-hidden="true" className={cx("pointer-events-none absolute inset-0 -z-10", className)}>
      {poster && (
        <Image src={poster} alt="" fill priority={priority} sizes="100vw" className="object-cover" />
      )}
      <video
        className="absolute inset-0 size-full object-cover motion-reduce:hidden"
        src={src}
        poster={poster}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
      />
    </div>
  );
}
