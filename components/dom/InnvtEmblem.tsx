import { useId } from 'react';

interface InnvtEmblemProps {
  size?: number;
  className?: string;
  decorative?: boolean;
}

export default function InnvtEmblem({
  size = 36,
  className,
  decorative = true,
}: InnvtEmblemProps) {
  const uid = useId().replace(/:/g, '');
  const ml = `${uid}-ml`;
  const mr = `${uid}-mr`;
  const bd = `${uid}-bd`;
  const sh = `${uid}-sh`;
  const pv = `${uid}-pv`;
  const rs = `${uid}-rs`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 512 512"
      fill="none"
      className={className}
      aria-hidden={decorative ? true : undefined}
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : 'Innvt Emblem'}
    >
      <defs>
        <linearGradient id={ml} x1="120" y1="100" x2="260" y2="480" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F1F4FA" />
          <stop offset="28%" stopColor="#A8B0C2" />
          <stop offset="58%" stopColor="#4A5062" />
          <stop offset="85%" stopColor="#8F98AD" />
          <stop offset="100%" stopColor="#272B38" />
        </linearGradient>
        <linearGradient id={mr} x1="244" y1="36" x2="408" y2="476" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="22%" stopColor="#B9C1D4" />
          <stop offset="50%" stopColor="#53596E" />
          <stop offset="78%" stopColor="#9AA3B8" />
          <stop offset="100%" stopColor="#232735" />
        </linearGradient>
        <linearGradient id={bd} x1="244" y1="60" x2="360" y2="440" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6B7288" />
          <stop offset="45%" stopColor="#252938" />
          <stop offset="100%" stopColor="#141722" />
        </linearGradient>
        <linearGradient id={sh} x1="245" y1="36" x2="282" y2="270" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="42%" stopColor="#CBD2E2" />
          <stop offset="100%" stopColor="#4B5268" />
        </linearGradient>
        <linearGradient id={pv} x1="160" y1="100" x2="365" y2="420" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#D8CCFF" />
          <stop offset="48%" stopColor="#8B6BFF" />
          <stop offset="100%" stopColor="#C4B5FD" />
        </linearGradient>
        <linearGradient id={rs} x1="130" y1="40" x2="395" y2="480" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8A93A8" stopOpacity="0.95" />
          <stop offset="45%" stopColor="#D4AF37" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#7C5CFF" stopOpacity="0.9" />
        </linearGradient>
      </defs>
      <path
        d="M 226 100 C 148 136, 110 200, 120 278 C 129 348, 178 416, 244 486 L 244 440 C 192 380, 156 320, 152 258 C 148 198, 176 142, 226 100 Z"
        fill={`url(#${ml})`}
      />
      <path
        d="M 226 100 C 176 142, 148 198, 152 258 C 156 320, 192 380, 244 440 L 244 412 C 202 362, 174 308, 171 254 C 168 202, 188 150, 226 100 Z"
        fill={`url(#${bd})`}
      />
      <path
        d="M 245 34 L 410 246 L 244 486 L 244 440 L 372 246 L 268 112 L 245 34 Z"
        fill={`url(#${mr})`}
      />
      <path
        d="M 268 112 L 372 246 L 244 440 L 244 412 L 348 246 L 276 148 L 268 112 Z"
        fill={`url(#${bd})`}
      />
      <path d="M 245 34 L 276 148 L 242 276 L 245 34 Z" fill={`url(#${sh})`} />
      <path
        d="M 218 112 C 174 156, 156 206, 160 256 C 164 312, 198 368, 244 422 L 358 246 L 272 134 L 244 252"
        stroke={`url(#${pv})`}
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 226 100 C 148 136, 110 200, 120 278 C 129 348, 178 416, 244 486 L 410 246 L 245 34"
        stroke={`url(#${rs})`}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
