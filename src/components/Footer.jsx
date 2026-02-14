import { Link } from 'react-router-dom';
import { Twitter, Linkedin, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#18181C] border-t border-[#3B3B42] text-white py-14 lg:py-16">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 lg:gap-12 mb-12">
          <div>
            <Link to="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-lg bg-gradient-primary flex items-center justify-center">
                <span className="text-white font-bold text-lg">✦</span>
              </div>
              <span className="text-white font-bold text-xl">Squid</span>
            </Link>
            <p className="text-[#9E9E9E] text-sm leading-relaxed">
              Beautiful landing page design template for your next project.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Sections</h4>
            <ul className="space-y-3 text-[#9E9E9E] text-sm">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/#features" className="hover:text-white transition-colors">Features</Link></li>
              <li><Link to="/#pricing" className="hover:text-white transition-colors">Pricing</Link></li>
              <li><Link to="/#contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Links</h4>
            <ul className="space-y-3 text-[#9E9E9E] text-sm">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/preview" className="hover:text-white transition-colors">About</Link></li>
              <li><Link to="/#pricing" className="hover:text-white transition-colors">Pricing</Link></li>
              <li><a href="#" className="hover:text-white transition-colors">Support</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Another Links</h4>
            <ul className="space-y-3 text-[#9E9E9E] text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Medium</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Medium Sale</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Products Sale</a></li>
              <li><Link to="/coming-soon" className="hover:text-white transition-colors">Coming Soon</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#3B3B42] pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[#9E9E9E] text-sm text-center md:text-left">
            All Rights Reserved © 2025
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-[#9E9E9E] hover:text-white transition-colors" aria-label="Twitter">
              <Twitter size={20} />
            </a>
            <a href="#" className="text-[#9E9E9E] hover:text-white transition-colors" aria-label="LinkedIn">
              <Linkedin size={20} />
            </a>
            <a href="#" className="text-[#9E9E9E] hover:text-white transition-colors" aria-label="YouTube">
              <Youtube size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
