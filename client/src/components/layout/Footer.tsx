import { Link } from "wouter";
import { Phone, Mail, MapPin, Linkedin, Facebook, Twitter, ArrowUp } from "lucide-react";
import logoImg from "@assets/ChatGPT_Image_Dec_25,_2025,_07_50_55_PM_1766692265388.png";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-slate-900 text-white pt-20 pb-10 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <Link href="/">
              <a className="block">
                <img src={logoImg} alt="NEXHOLD Facilities" className="h-32 md:h-48 w-auto brightness-0 invert transition-all duration-300" />
              </a>
            </Link>
            <p className="text-slate-400 leading-relaxed max-w-xs">
              Ghana’s most trusted facilities management partner. Smart, efficient, and sustainable solutions for properties that perform.
            </p>
          </div>

          <div>
            <h3 className="font-serif text-lg font-semibold mb-6 text-white border-b border-teal-500/30 pb-2 inline-block">Services</h3>
            <ul className="space-y-4 text-slate-400">
              <li><Link href="/services"><a className="hover:text-teal-400 transition-colors">Building Maintenance</a></Link></li>
              <li><Link href="/services"><a className="hover:text-teal-400 transition-colors">Janitorial Services</a></Link></li>
              <li><Link href="/services"><a className="hover:text-teal-400 transition-colors">Security & Access</a></Link></li>
              <li><Link href="/services"><a className="hover:text-teal-400 transition-colors">Energy Management</a></Link></li>
              <li><Link href="/services"><a className="hover:text-teal-400 transition-colors">Landscaping</a></Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-lg font-semibold mb-6 text-white border-b border-teal-500/30 pb-2 inline-block">Company</h3>
            <ul className="space-y-4 text-slate-400">
              <li><Link href="/about"><a className="hover:text-teal-400 transition-colors">About Us</a></Link></li>
              <li><Link href="/clients"><a className="hover:text-teal-400 transition-colors">Industries</a></Link></li>
              <li><Link href="/contact"><a className="hover:text-teal-400 transition-colors">Contact</a></Link></li>
              <li><Link href="/contact"><a className="hover:text-teal-400 transition-colors">Careers</a></Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-lg font-semibold mb-6 text-white border-b border-teal-500/30 pb-2 inline-block">Contact</h3>
            <ul className="space-y-4 text-slate-400">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-teal-500 shrink-0 mt-1" />
                <span>#7 Oshimpa Street,<br/>North-Kaneshie, Accra<br/>P. O. Box CT 3090</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-teal-500 shrink-0" />
                <a href="tel:+233248526794" className="hover:text-white transition-colors">+233 (0)248 526 794</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-teal-500 shrink-0" />
                <a href="mailto:info@nexhold-facilities.com" className="hover:text-white transition-colors">info@nexhold-facilities.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} NEXHOLD Facilities. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-slate-400">
            <a href="#" className="hover:text-teal-400 transition-colors"><Linkedin className="w-5 h-5" /></a>
            <a href="#" className="hover:text-teal-400 transition-colors"><Facebook className="w-5 h-5" /></a>
            <a href="#" className="hover:text-teal-400 transition-colors"><Twitter className="w-5 h-5" /></a>
          </div>
        </div>
      </div>
      
      {/* Back to top */}
      <button 
        onClick={scrollToTop}
        className="absolute bottom-10 right-10 bg-teal-600 hover:bg-teal-500 text-white p-3 rounded-none shadow-lg transition-all"
        aria-label="Back to top"
      >
        <ArrowUp className="w-5 h-5" />
      </button>
    </footer>
  );
}
