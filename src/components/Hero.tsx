import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Language, translations } from '../translations';

interface HeroProps {
  language: Language;
}

const Hero = ({ language }: HeroProps) => {
  const t = translations[language].hero;

  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/aistudio/image_kerst_2026_b46206e5.jpeg"
          alt="VOVON Development — Fijne Feestdagen, vol energie samen verder in 2027"
          className="w-full h-full object-cover object-center"
          fetchPriority="high"
          decoding="async"
        />
        <div className="absolute inset-0 bg-slate-900/25 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-slate-900/15 to-slate-900/30" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight mb-4 drop-shadow-md">
            {t.title} <br className="hidden md:block" />
            <span className="text-vovon-400">{t.subtitle}</span>
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        >
          <p className="text-sm md:text-base lg:text-lg text-slate-100 max-w-xl mx-auto mb-7 font-light leading-relaxed drop-shadow">
            {t.description}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="flex flex-col sm:flex-row gap-3 justify-center"
        >
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-sm font-medium rounded-full text-white bg-vovon-600 hover:bg-vovon-700 transition-all shadow-lg hover:shadow-vovon-500/30"
          >
            {t.ctaPrimary}
            <ArrowRight className="ml-2 h-4 w-4" />
          </a>
          <a
            href="#services"
            className="inline-flex items-center justify-center px-6 py-3 border border-white/30 backdrop-blur-sm text-sm font-medium rounded-full text-white hover:bg-white/10 transition-all"
          >
            {t.ctaSecondary}
          </a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center p-1">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className="w-1 h-1 bg-white rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
