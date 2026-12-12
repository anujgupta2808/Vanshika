import { Link } from 'react-router-dom';
import { ArrowUp, Mail, MapPin, Phone, Clock } from 'lucide-react';
import BrandLogo from '../common/BrandLogo';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="mt-16 border-t border-[#E5EEEC] bg-gradient-to-b from-white to-[#EEF9F6] pb-20 md:pb-8">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <BrandLogo />
            <p className="text-xs leading-relaxed text-[#64748B]">
              Vanshika Multispeciality Hospital delivers compassionate, technology-enabled medical
              care across 10+ clinical specialities with 24/7 emergency readiness.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full bg-[#FFF0E9] px-3 py-1.5 text-xs font-bold text-[#C85A3F]">
              <span>24/7 Emergency: +91 98765 43999</span>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold text-[#203247]">Patient Services</h4>
            <ul className="mt-3 space-y-2 text-xs text-[#64748B]">
              <li>
                <Link to="/doctors" className="hover:text-[#078F86]">
                  Find Doctors & Specialists
                </Link>
              </li>
              <li>
                <Link to="/departments" className="hover:text-[#078F86]">
                  Departments & Treatments
                </Link>
              </li>
              <li>
                <Link to="/appointments" className="hover:text-[#078F86]">
                  Book Online Appointment
                </Link>
              </li>
              <li>
                <Link to="/pharmacy" className="hover:text-[#078F86]">
                  Online Pharmacy
                </Link>
              </li>
              <li>
                <Link to="/payments" className="hover:text-[#078F86]">
                  Online Payments & Billing
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-[#203247]">Donations & Portals</h4>
            <ul className="mt-3 space-y-2 text-xs text-[#64748B]">
              <li>
                <Link to="/blood-bank" className="hover:text-[#078F86]">
                  Blood Bank & Donor Registration
                </Link>
              </li>
              <li>
                <Link to="/organ-donation" className="hover:text-[#078F86]">
                  Organ Donation Registry
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-[#078F86]">
                  Patient & Staff Demo Login
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#078F86]">
                  Contact Reception
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-[#203247]">Contact Information</h4>
            <ul className="mt-3 space-y-2.5 text-xs text-[#64748B]">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#19B5A9]" />
                <span>Plot 18, Vanshika Health City, Baner Road, Pune 411045</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-[#19B5A9]" />
                <span>Reception: +91 98765 43210</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-[#19B5A9]" />
                <span>care@vanshikahospital.demo</span>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="h-4 w-4 shrink-0 text-[#19B5A9]" />
                <span>OPD: Mon–Sat 8:00 AM – 8:00 PM | ER: 24/7</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-[#E5EEEC] pt-6 text-xs text-[#64748B] sm:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link to="/contact" className="hover:text-[#078F86]">
              About Us
            </Link>
            <span>|</span>
            <Link to="/organ-donation" className="hover:text-[#078F86]">
              Privacy Notice
            </Link>
            <span>|</span>
            <Link to="/payments" className="hover:text-[#078F86]">
              Demo Billing Terms
            </Link>
            <span>|</span>
            <Link to="/departments" className="hover:text-[#078F86]">
              Sitemap
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <span>© 2026 Vanshika Hospital. Demonstration Frontend Only.</span>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll to top"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-[#19B5A9] text-white shadow-sm transition hover:bg-[#078F86]"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
