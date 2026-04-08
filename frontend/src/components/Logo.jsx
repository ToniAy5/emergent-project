export default function Logo({ variant = 'full' }) {
  return (
    <div className="flex items-center" data-testid="tks-logo">
      <img
        src="/tks-logo.png"
        alt="TKS Kurier-Service"
        className="h-12 sm:h-14 w-auto object-contain"
        style={{ 
          mixBlendMode: 'screen',
          filter: 'brightness(1.8) contrast(1.6)'
        }}
      />
    </div>
  );
}
