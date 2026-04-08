export default function Logo({ variant = 'full' }) {
  return (
    <div className="flex items-center gap-3" data-testid="tks-logo">
      {/* Logo Badge */}
      <div className="relative w-12 h-12 bg-tks-yellow rounded-xl flex items-center justify-center overflow-hidden">
        <span className="font-heading font-extrabold text-[22px] text-black tracking-tight leading-none">
          TKS
        </span>
        {/* Speed accent lines */}
        <div className="absolute bottom-1 left-1.5 right-1.5 flex flex-col gap-[2px]">
          <div className="h-[2px] bg-black/10 rounded-full w-3/4" />
          <div className="h-[1.5px] bg-black/5 rounded-full w-1/2" />
        </div>
      </div>

      {/* Text */}
      {variant === 'full' && (
        <div className="hidden sm:block leading-tight">
          <span className="font-heading font-bold text-lg tracking-wide text-white">
            KURIER-SERVICE
          </span>
          <span className="block text-xs text-zinc-400 tracking-[0.25em] font-medium">
            GMBH
          </span>
        </div>
      )}
    </div>
  );
}
