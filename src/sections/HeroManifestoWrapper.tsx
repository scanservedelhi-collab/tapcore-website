export default function HeroManifestoWrapper({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative">
      {/* Fixed background only for first sections */}
      <div className="fixed inset-0 -z-10">
        <img
          src="/hero_city.png"
          alt=""
          className="w-full h-full object-cover"
          style={{ filter: 'saturate(0.9) contrast(1.05)' }}
        />
      </div>

      {children}
    </div>
  );
}
