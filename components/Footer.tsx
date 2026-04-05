export default function Footer() {
  return (
    <footer className="bg-neutral-950 text-white pt-24 pb-12 px-6 md:px-12 border-t border-white/5">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 md:col-span-2">
          <h3 className="text-3xl tracking-[0.2em] font-light mb-6">
            AURA<span className="text-primary-500 font-medium">.</span>
          </h3>
          <p className="text-white/60 max-w-sm font-light leading-relaxed">
            Crafting timeless spaces that elevate the everyday. We blend minimalist aesthetics with functional warmth to create environments that inspire.
          </p>
        </div>
        
        <div>
          <h4 className="uppercase tracking-widest text-sm text-white/50 mb-6 font-medium">Studio</h4>
          <ul className="space-y-4 font-light text-white/80">
            <li><a href="#" className="hover:text-primary-500 transition-colors">About Us</a></li>
            <li><a href="#" className="hover:text-primary-500 transition-colors">Portfolio</a></li>
            <li><a href="#" className="hover:text-primary-500 transition-colors">Journal</a></li>
            <li><a href="#" className="hover:text-primary-500 transition-colors">Careers</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="uppercase tracking-widest text-sm text-white/50 mb-6 font-medium">Contact</h4>
          <ul className="space-y-4 font-light text-white/80">
            <li>hello@aurainteriors.com</li>
            <li>+1 (555) 123-4567</li>
            <li className="pt-4">
              1200 Minimalist Ave.<br />
              Design District, NY 10001
            </li>
          </ul>
        </div>
      </div>
      
      <div className="container mx-auto pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-xs font-light tracking-widest text-white/40">
        <p>&copy; {new Date().getFullYear()} AURA INTERIORS. ALL RIGHTS RESERVED.</p>
        <div className="flex gap-6 mt-4 md:mt-0">
          <a href="#" className="hover:text-white transition-colors">INSTAGRAM</a>
          <a href="#" className="hover:text-white transition-colors">PINTEREST</a>
          <a href="#" className="hover:text-white transition-colors">LINKEDIN</a>
        </div>
      </div>
    </footer>
  );
}
