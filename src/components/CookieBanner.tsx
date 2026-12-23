import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Language } from '../translations';

interface CookieBannerProps {
  language: Language;
}

const CookieBanner = ({ language }: CookieBannerProps) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookieConsent');
    if (!consent) {
      setIsVisible(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('cookieConsent', 'true');
    setIsVisible(false);
  };

  const handleClose = () => {
    localStorage.setItem('cookieConsent', 'dismissed');
    setIsVisible(false);
  };

  const copy =
    language === 'en'
      ? {
          text: 'We use functional cookies to ensure our website runs smoothly. By continuing to use this site, you agree to this.',
          accept: 'Accept',
          close: 'Close',
        }
      : {
          text: 'We gebruiken cookies om ervoor te zorgen dat onze site zo soepel mogelijk draait. Als u doorgaat met het gebruiken van deze site, gaan we ervan uit dat u ermee instemt.',
          accept: 'Accepteren',
          close: 'Sluiten',
        };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-0 left-0 right-0 z-50 bg-slate-900 text-slate-300 border-t border-slate-800 shadow-2xl"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-center sm:text-left flex-1">
              {copy.text}
            </p>
            <div className="flex items-center gap-4 shrink-0">
              <button
                onClick={handleAccept}
                className="px-6 py-2 bg-vovon-600 hover:bg-vovon-700 text-white text-sm font-medium rounded-full transition-colors cursor-pointer"
              >
                {copy.accept}
              </button>
              <button
                onClick={handleClose}
                className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-full transition-colors cursor-pointer"
                aria-label={copy.close}
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CookieBanner;
