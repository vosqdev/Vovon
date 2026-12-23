import { useState } from 'react';
import { Linkedin, Mail, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Language, translations } from '../translations';
import { Logo } from './Logo';
import PrivacyPolicyModal from './PrivacyPolicyModal';
import DisclaimerModal from './DisclaimerModal';
import TermsModal from './TermsModal';

interface FooterProps {
  language: Language;
}

const Footer = ({ language }: FooterProps) => {
  const [isPrivacyModalOpen, setIsPrivacyModalOpen] = useState(false);
  const [isDisclaimerModalOpen, setIsDisclaimerModalOpen] = useState(false);
  const [isTermsModalOpen, setIsTermsModalOpen] = useState(false);
  const t = translations[language].footer;
  const navT = translations[language].nav;

  return (
    <footer className="bg-slate-900 text-slate-300 py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="mb-4 block" aria-label="VOVON Home">
              <Logo className="h-8 w-auto text-white" />
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              {t.description}
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4 uppercase tracking-wider text-sm">{t.navigation}</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/#home" className="hover:text-vovon-400 transition-colors">{navT.home}</Link></li>
              <li><Link to="/#about" className="hover:text-vovon-400 transition-colors">{navT.about}</Link></li>
              <li><Link to="/#services" className="hover:text-vovon-400 transition-colors">{navT.services}</Link></li>
              <li><Link to="/#references" className="hover:text-vovon-400 transition-colors">{navT.references}</Link></li>
              <li><Link to="/#news" className="hover:text-vovon-400 transition-colors">{navT.news}</Link></li>
              <li><Link to="/faq" className="hover:text-vovon-400 transition-colors">{navT.faq}</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 uppercase tracking-wider text-sm">{t.legal}</h4>
            <ul className="space-y-2 text-sm">
              <li><button onClick={() => setIsPrivacyModalOpen(true)} className="hover:text-vovon-400 transition-colors cursor-pointer">{t.privacy}</button></li>
              <li><button onClick={() => setIsDisclaimerModalOpen(true)} className="hover:text-vovon-400 transition-colors cursor-pointer">{t.terms}</button></li>
              <li><button onClick={() => setIsPrivacyModalOpen(true)} className="hover:text-vovon-400 transition-colors cursor-pointer">{t.cookies}</button></li>
              <li><button onClick={() => setIsTermsModalOpen(true)} className="hover:text-vovon-400 transition-colors cursor-pointer">{t.generalTerms}</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 uppercase tracking-wider text-sm">{t.connect}</h4>
            <div className="flex items-center space-x-3">
              <a
                href="https://www.linkedin.com/in/patrick-vos-49527726/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Patrick Vos"
                className="p-2.5 rounded-lg bg-slate-800/80 text-slate-300 hover:bg-vovon-600 hover:text-white transition-colors"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="mailto:info@vovon.nl"
                aria-label="E-mail VOVON"
                className="p-2.5 rounded-lg bg-slate-800/80 text-slate-300 hover:bg-vovon-600 hover:text-white transition-colors"
              >
                <Mail size={18} />
              </a>
              <a
                href="tel:+31611692001"
                aria-label="Bel VOVON"
                className="p-2.5 rounded-lg bg-slate-800/80 text-slate-300 hover:bg-vovon-600 hover:text-white transition-colors"
              >
                <Phone size={18} />
              </a>
            </div>
            <p className="mt-4 text-xs text-slate-500">
              KvK 42020414 · Elburg
            </p>
          </div>
        </div>
        
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} VOVON. {t.rights}</p>
          <p className="mt-2 md:mt-0">{t.design}</p>
        </div>
      </div>
      
      <PrivacyPolicyModal 
        isOpen={isPrivacyModalOpen} 
        onClose={() => setIsPrivacyModalOpen(false)} 
      />
      
      <DisclaimerModal 
        isOpen={isDisclaimerModalOpen} 
        onClose={() => setIsDisclaimerModalOpen(false)} 
      />
      
      <TermsModal 
        isOpen={isTermsModalOpen} 
        onClose={() => setIsTermsModalOpen(false)} 
      />
    </footer>
  );
};

export default Footer;
