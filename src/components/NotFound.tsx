import { Link } from 'react-router-dom';
import { ArrowLeft, Compass, HelpCircle, MessageSquare } from 'lucide-react';
import { Language } from '../translations';

interface NotFoundProps {
  language: Language;
}

export default function NotFound({ language }: NotFoundProps) {
  const isNl = language === 'nl';

  return (
    <main className="pt-32 pb-24 bg-[#faf9f6] border-t border-slate-200/80">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 mb-5">
          <span className="w-6 h-px bg-vovon-600"></span>
          <span className="text-vovon-600 font-bold uppercase tracking-widest text-xs">
            404 · {isNl ? 'Pagina niet gevonden' : 'Page not found'}
          </span>
          <span className="w-6 h-px bg-vovon-600"></span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mb-5">
          {isNl
            ? 'Deze pagina bestaat niet (meer).'
            : 'This page could not be found.'}
        </h1>

        <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl mx-auto mb-10">
          {isNl
            ? 'De link die u heeft gevolgd is mogelijk verplaatst of onjuist ingevoerd. Ga terug naar de homepage of kies direct een van de onderstaande onderdelen.'
            : 'The link you followed may have moved or been mistyped. Return to the homepage or jump directly to one of the sections below.'}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-slate-900 hover:bg-vovon-600 text-white text-sm font-semibold transition-colors shadow-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{isNl ? 'Terug naar Home' : 'Back to Home'}</span>
          </Link>

          <Link
            to="/#services"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white border border-slate-200 hover:border-vovon-500 text-slate-800 hover:text-vovon-600 text-sm font-semibold transition-colors"
          >
            <Compass className="w-4 h-4 text-vovon-600" />
            <span>{isNl ? 'Onze Diensten' : 'Our Services'}</span>
          </Link>

          <Link
            to="/faq"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white border border-slate-200 hover:border-vovon-500 text-slate-800 hover:text-vovon-600 text-sm font-semibold transition-colors"
          >
            <HelpCircle className="w-4 h-4 text-vovon-600" />
            <span>{isNl ? 'Veelgestelde vragen' : 'FAQ'}</span>
          </Link>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white border border-slate-200 hover:border-vovon-500 text-slate-800 hover:text-vovon-600 text-sm font-semibold transition-colors"
          >
            <MessageSquare className="w-4 h-4 text-vovon-600" />
            <span>Contact</span>
          </a>
        </div>
      </div>
    </main>
  );
}
