export default function Logo({ variant = 'full' }) {
  return (
    <div className="flex items-center" data-testid="tks-logo">
      <img
        src="/tks-logo.svg"
        alt="TKS Kurier-Service"
        className="h-12 sm:h-14 w-auto object-contain invert"
      />
    </div>
  );
}
