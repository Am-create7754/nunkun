const items = ['Slow-fermented sourdough', 'Vegan croissants', 'No refined sugar', 'Custom celebration cakes', 'Ceremonial matcha', 'Pet-friendly café', 'Whole black-wheat flour'];

// Endless scrolling strip of what we bake; the list is doubled so the loop is seamless
export default function Marquee() {
  return (
    <div className="relative my-16 md:my-20 overflow-hidden bg-brand-blue py-5 -rotate-1 scale-[1.02] shadow-lg">
      <div className="marquee-track flex w-max">
        {[...items, ...items].map((item, i) => (
          <span key={i} className="flex items-center font-heading italic text-2xl md:text-3xl text-white whitespace-nowrap">
            <span className="px-8">{item}</span>
            <span className="text-brand-clay not-italic">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
