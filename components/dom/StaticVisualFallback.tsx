import Image from 'next/image';

interface StaticVisualFallbackProps {
  reason?: string;
}

export default function StaticVisualFallback({ reason }: StaticVisualFallbackProps) {
  return (
    <div
      className="static-visual-fallback"
      aria-hidden="true"
      data-testid={reason === 'ambient-base' ? 'ambient-base-backdrop' : 'static-visual-fallback'}
      data-fallback-reason={reason}
    >
      <Image
        src="/fallback/cosmic-journey.svg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="static-visual-fallback__image"
      />
    </div>
  );
}
