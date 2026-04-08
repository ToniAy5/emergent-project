export default function Logo({ variant = 'full' }) {
  return (
    <div className="flex items-center gap-1.5" data-testid="tks-logo">
      {/* Geometric Icon - Faithful to original: tall crystal/arrow shape with bottom cubes */}
      <svg
        viewBox="0 0 44 60"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-10 sm:h-11 flex-shrink-0"
        aria-label="TKS Icon"
      >
        {/* === Upper arrow/crystal structure === */}
        {/* Far-left tall panel */}
        <polygon points="3,16 11,10 11,36 3,42" fill="white" />

        {/* Center-left tall panel (tallest, goes to top) */}
        <polygon points="11,10 19,2 19,30 11,36" fill="white" />

        {/* Center-right tall panel */}
        <polygon points="19,2 27,6 27,34 19,30" fill="white" />

        {/* Right panel */}
        <polygon points="27,6 35,12 35,40 27,34" fill="white" />

        {/* Dark separating lines for 3D depth */}
        <line x1="11" y1="10" x2="11" y2="36" stroke="#111" strokeWidth="1.8" />
        <line x1="19" y1="2" x2="19" y2="30" stroke="#111" strokeWidth="1.8" />
        <line x1="27" y1="6" x2="27" y2="34" stroke="#111" strokeWidth="1.2" />

        {/* === Middle diamond connector === */}
        <polygon points="11,36 19,30 27,34 19,40" fill="white" />
        <line x1="11" y1="36" x2="27" y2="34" stroke="#111" strokeWidth="0.8" />
        <line x1="19" y1="30" x2="19" y2="40" stroke="#111" strokeWidth="1.2" />

        {/* === Bottom-left cube === */}
        {/* top face */}
        <polygon points="3,42 11,36 19,40 11,46" fill="white" />
        {/* left face */}
        <polygon points="3,42 11,46 11,55 3,51" fill="white" />
        {/* right face */}
        <polygon points="11,46 19,40 19,50 11,55" fill="white" />
        {/* depth lines */}
        <line x1="11" y1="36" x2="11" y2="55" stroke="#111" strokeWidth="1.5" />
        <line x1="3" y1="42" x2="19" y2="40" stroke="#111" strokeWidth="0.7" />

        {/* === Bottom-right cube === */}
        {/* top face */}
        <polygon points="19,40 27,34 35,40 27,46" fill="white" />
        {/* left face */}
        <polygon points="19,40 27,46 27,55 19,50" fill="white" />
        {/* right face */}
        <polygon points="27,46 35,40 35,50 27,55" fill="white" />
        {/* depth lines */}
        <line x1="27" y1="34" x2="27" y2="55" stroke="#111" strokeWidth="1" />
        <line x1="19" y1="40" x2="35" y2="40" stroke="#111" strokeWidth="0.7" />
      </svg>

      {/* Text: TKS + Kurier-Service */}
      <div className="flex flex-col leading-none">
        <span className="font-heading font-black text-[28px] sm:text-[34px] text-white tracking-tight leading-none">
          TKS
        </span>
        {variant === 'full' && (
          <span className="hidden sm:block text-[10px] text-zinc-400 tracking-[0.06em] mt-px" style={{ fontFamily: "'Manrope', sans-serif" }}>
            Kurier-Service
          </span>
        )}
      </div>
    </div>
  );
}
