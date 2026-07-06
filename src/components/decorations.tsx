interface DecoProps {
  className?: string;
  style?: React.CSSProperties;
}

export function GeometricPattern({ className, style }: DecoProps) {
  return (
    <svg
      className={className}
      style={style}
      viewBox="0 0 400 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M200 0L400 200L200 400L0 200L200 0Z" fill="currentColor" opacity="0.03" />
      <path d="M200 50L350 200L200 350L50 200L200 50Z" fill="currentColor" opacity="0.04" />
      <path d="M200 100L300 200L200 300L100 200L200 100Z" fill="currentColor" opacity="0.05" />
      <circle cx="200" cy="200" r="150" stroke="currentColor" strokeWidth="0.5" opacity="0.03" />
      <circle cx="200" cy="200" r="100" stroke="currentColor" strokeWidth="0.5" opacity="0.04" />
    </svg>
  );
}

export function DiamondOrnament({ className, style }: DecoProps) {
  return (
    <svg
      className={className}
      style={style}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M12 2L22 12L12 22L2 12L12 2Z" stroke="currentColor" strokeWidth="0.5" />
      <path d="M12 6L18 12L12 18L6 12L12 6Z" stroke="currentColor" strokeWidth="0.5" />
      <circle cx="12" cy="12" r="3" fill="currentColor" opacity="0.15" />
    </svg>
  );
}

export function CarOutline({ className, style }: DecoProps) {
  return (
    <svg
      className={className}
      style={style}
      viewBox="0 0 200 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect x="15" y="35" width="170" height="40" rx="6" stroke="currentColor" strokeWidth="0.8" />
      <rect x="35" y="18" width="80" height="25" rx="4" stroke="currentColor" strokeWidth="0.8" />
      <line x1="115" y1="18" x2="145" y2="35" stroke="currentColor" strokeWidth="0.8" />
      <circle cx="55" cy="72" r="12" stroke="currentColor" strokeWidth="0.8" />
      <circle cx="145" cy="72" r="12" stroke="currentColor" strokeWidth="0.8" />
      <circle cx="55" cy="72" r="4" fill="currentColor" opacity="0.15" />
      <circle cx="145" cy="72" r="4" fill="currentColor" opacity="0.15" />
    </svg>
  );
}

export function DotsGrid({ className, style }: DecoProps) {
  return (
    <svg
      className={className}
      style={style}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {Array.from({ length: 6 }, (_, row) =>
        Array.from({ length: 6 }, (_, col) => (
          <circle
            key={`${row}-${col}`}
            cx={10 + col * 20}
            cy={10 + row * 20}
            r={1.5}
            fill="currentColor"
            opacity={0.08 + (row + col) * 0.008}
          />
        ))
      )}
    </svg>
  );
}

export function CornerFrame({ className, style }: DecoProps) {
  return (
    <svg
      className={className}
      style={style}
      viewBox="0 0 60 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M1 59V1H59" stroke="currentColor" strokeWidth="0.5" opacity="0.2" />
      <path d="M1 48V1H48" stroke="currentColor" strokeWidth="0.5" opacity="0.15" />
      <circle cx="1" cy="1" r="2" fill="currentColor" opacity="0.15" />
      <circle cx="59" cy="1" r="2" fill="currentColor" opacity="0.15" />
      <circle cx="1" cy="59" r="2" fill="currentColor" opacity="0.15" />
      <circle cx="59" cy="59" r="2" fill="currentColor" opacity="0.15" />
    </svg>
  );
}
