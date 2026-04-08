export default function Logo({ variant = 'full' }) {
  return (
    <div className="flex items-center gap-2.5" data-testid="tks-logo">
      {/* Isometric Cube Cluster Icon */}
      <svg
        viewBox="0 0 72 82"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-10 sm:h-11 flex-shrink-0"
        aria-label="TKS Logo Icon"
      >
        {/* Top cube */}
        <path d="M28 8 L44 0 L44 22 L28 30 Z" fill="#FFD400" />
        <path d="M44 0 L60 8 L60 30 L44 22 Z" fill="#D4AD00" />
        <path d="M28 8 L44 0 L60 8 L44 16 Z" fill="#FFEC80" />

        {/* Bottom-left cube */}
        <path d="M10 34 L26 26 L26 48 L10 56 Z" fill="#FFD400" />
        <path d="M26 26 L42 34 L42 56 L26 48 Z" fill="#D4AD00" />
        <path d="M10 34 L26 26 L42 34 L26 42 Z" fill="#FFEC80" />

        {/* Bottom-right cube */}
        <path d="M36 50 L52 42 L52 64 L36 72 Z" fill="#FFD400" />
        <path d="M52 42 L68 50 L68 72 L52 64 Z" fill="#D4AD00" />
        <path d="M36 50 L52 42 L68 50 L52 58 Z" fill="#FFEC80" />
      </svg>

      {/* Text Block */}
      <div className="flex flex-col leading-none">
        <span className="font-heading font-extrabold text-[26px] sm:text-[30px] text-white tracking-tight">
          TKS
        </span>
        {variant === 'full' && (
          <>
            <span className="font-heading font-semibold text-[10px] sm:text-[11px] text-zinc-400 tracking-[0.18em] mt-0.5 hidden sm:block">
              KURIER-SERVICE
            </span>
          </>
        )}
      </div>
    </div>
  );
}
