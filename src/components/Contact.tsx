import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, PhoneCall, MessageSquare, Clock, AlertCircle, CheckCircle2 } from 'lucide-react';
import { Language, translations } from '../translations';

interface ContactProps {
  language: Language;
}

export type ContactTopicKey =
  | 'algemeen'
  | 'vastgoed-gebied'
  | 'netcongestie-energie'
  | 'energiehubs-bess'
  | 'onafhankelijk-advies'
  | 'interim-regie';

export interface ContactPrefillDetail {
  topic?: ContactTopicKey;
  mode?: 'message' | 'callback';
  note?: string;
}

const encode = (data: Record<string, string>) => {
  return Object.keys(data)
    .map((key) => encodeURIComponent(key) + '=' + encodeURIComponent(data[key]))
    .join('&');
};

const TOPIC_OPTIONS: Record<Language, { key: ContactTopicKey; label: string }[]> = {
  nl: [
    { key: 'algemeen', label: 'Eerste verkenning / Algemene vraag' },
    { key: 'vastgoed-gebied', label: 'Vastgoed- & Gebiedsontwikkeling' },
    { key: 'netcongestie-energie', label: 'Netcongestie, Energieplanologie & NetZero' },
    { key: 'energiehubs-bess', label: 'Energiehubs & Batterijopslag (BESS)' },
    { key: 'onafhankelijk-advies', label: 'Onafhankelijk Advies / Haalbaarheid / Due Diligence' },
    { key: 'interim-regie', label: 'Interim Management & Procesregie' },
  ],
  en: [
    { key: 'algemeen', label: 'Initial Exploration / General Inquiry' },
    { key: 'vastgoed-gebied', label: 'Real Estate & Area Development' },
    { key: 'netcongestie-energie', label: 'Grid Congestion, Energy Spatial Planning & NetZero' },
    { key: 'energiehubs-bess', label: 'Energy Hubs & Battery Storage (BESS)' },
    { key: 'onafhankelijk-advies', label: 'Independent Advisory / Feasibility / Due Diligence' },
    { key: 'interim-regie', label: 'Interim Management & Process Direction' },
  ],
};

const TIME_SLOTS: Record<Language, { key: string; label: string }[]> = {
  nl: [
    { key: 'ochtend', label: 'Ochtend (09:00 – 12:00)' },
    { key: 'middag', label: 'Middag (12:00 – 17:00)' },
    { key: 'flexibel', label: 'Geen voorkeur' },
  ],
  en: [
    { key: 'ochtend', label: 'Morning (09:00 – 12:00)' },
    { key: 'middag', label: 'Afternoon (12:00 – 17:00)' },
    { key: 'flexibel', label: 'No preference' },
  ],
};

const Contact = ({ language }: ContactProps) => {
  const t = translations[language].contact;
  const isNl = language === 'nl';

  const [contactMode, setContactMode] = useState<'message' | 'callback'>('message');
  const [selectedTopic, setSelectedTopic] = useState<ContactTopicKey>('algemeen');
  const [preferredTime, setPreferredTime] = useState<string>('flexibel');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [botField, setBotField] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // Listen for prefill events triggered from Services, FAQ, or Project Cards
  useEffect(() => {
    const handlePrefill = (event: Event) => {
      const detail = (event as CustomEvent<ContactPrefillDetail>).detail;
      if (!detail) return;
      if (detail.topic) setSelectedTopic(detail.topic);
      if (detail.mode) setContactMode(detail.mode);
      if (detail.note) {
        setFormData((prev) => ({
          ...prev,
          message: prev.message.trim() ? prev.message : detail.note!,
        }));
      }
      setIsSuccess(false);
      setSubmitError(null);
    };

    window.addEventListener('vovon:contact-prefill', handlePrefill);
    return () => window.removeEventListener('vovon:contact-prefill', handlePrefill);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (submitError) setSubmitError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(null);

    const topicLabel =
      TOPIC_OPTIONS[language].find((opt) => opt.key === selectedTopic)?.label || selectedTopic;
    const timeLabel =
      contactMode === 'callback'
        ? TIME_SLOTS[language].find((slot) => slot.key === preferredTime)?.label || preferredTime
        : '-';

    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encode({
          'form-name': 'contact',
          contactType: contactMode === 'callback' ? 'Terugbelverzoek (15 min kennismaking)' : 'Bericht',
          subject: topicLabel,
          preferredTime: timeLabel,
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          message:
            formData.message.trim() ||
            (contactMode === 'callback'
              ? `Terugbelverzoek (${timeLabel}) over: ${topicLabel}`
              : ''),
          ...(botField ? { 'bot-field': botField } : {}),
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      setIsSuccess(true);
      setFormData({ name: '', email: '', phone: '', message: '' });
      setBotField('');
    } catch {
      setSubmitError(
        isNl
          ? 'Het versturen via het formulier is op dit moment niet gelukt. Neem gerust direct contact op via info@vovon.nl of bel +31 (0)6 116 92 001.'
          : 'Sending via the form failed right now. Please reach out directly via info@vovon.nl or call +31 (0)6 116 92 001.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">{t.title}</h2>
            <p className="text-lg text-slate-600 mb-10 leading-relaxed">
              {t.description}
            </p>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="bg-vovon-100 p-3 rounded-full">
                  <Mail className="w-6 h-6 text-vovon-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">{t.info.email}</h3>
                  <a href="mailto:info@vovon.nl" className="text-slate-600 hover:text-vovon-600 transition-colors">
                    info@vovon.nl
                  </a>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="bg-vovon-100 p-3 rounded-full">
                  <Phone className="w-6 h-6 text-vovon-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">{t.info.phone}</h3>
                  <a href="tel:+31611692001" className="text-slate-600 hover:text-vovon-600 transition-colors">
                    +31 (0)6 116 92 001
                  </a>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="bg-vovon-100 p-3 rounded-full">
                  <MapPin className="w-6 h-6 text-vovon-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">{t.info.office}</h3>
                  <p className="text-slate-600">
                    Leeuwerik 4<br />
                    8081 ZJ ELBURG<br />
                    {t.info.country}
                  </p>
                </div>
              </div>
            </div>

            {/* Quick 15-min Intro Callout Card */}
            <div className="mt-10 p-6 rounded-2xl bg-slate-50 border border-slate-200/80">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-vovon-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                  <PhoneCall className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 mb-1">
                    {isNl ? 'Liever kort telefonisch sparren (15 min)?' : 'Prefer a quick 15-min intro call?'}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-3">
                    {isNl
                      ? 'Plan direct een vrijblijvend terugbelverzoek voor een eerste verkenning van uw locatie, netaansluiting of ontwikkelvraag.'
                      : 'Request a no-obligation callback for a brief first exploration of your location, grid connection, or development challenge.'}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setContactMode('callback');
                      setIsSuccess(false);
                    }}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-vovon-600 hover:text-vovon-700 transition-colors cursor-pointer"
                  >
                    <Clock className="w-4 h-4" />
                    <span>{isNl ? 'Terugbelverzoek aanvragen →' : 'Request a callback →'}</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form Card */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-slate-50 p-6 sm:p-8 rounded-2xl shadow-lg border border-slate-100"
          >
            {/* Mode Switch: Message vs Callback */}
            {!isSuccess && (
              <div className="grid grid-cols-2 gap-2 p-1 bg-white rounded-xl border border-slate-200/80 mb-6">
                <button
                  type="button"
                  onClick={() => {
                    setContactMode('message');
                    setSubmitError(null);
                  }}
                  className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    contactMode === 'message'
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <MessageSquare className="w-4 h-4 shrink-0" />
                  <span>{isNl ? 'Stuur bericht' : 'Send message'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setContactMode('callback');
                    setSubmitError(null);
                  }}
                  className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    contactMode === 'callback'
                      ? 'bg-vovon-600 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <PhoneCall className="w-4 h-4 shrink-0" />
                  <span>{isNl ? 'Terugbelverzoek' : 'Callback (15 min)'}</span>
                </button>
              </div>
            )}

            {isSuccess ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mb-4 border border-emerald-200">
                  <CheckCircle2 className="w-8 h-8 text-emerald-600" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">
                  {contactMode === 'callback'
                    ? isNl
                      ? 'Terugbelverzoek ontvangen!'
                      : 'Callback request received!'
                    : t.form.successTitle}
                </h3>
                <p className="text-slate-600 max-w-sm">
                  {contactMode === 'callback'
                    ? isNl
                      ? 'Bedankt voor uw verzoek. Wij bellen u op het gewenste moment terug voor een eerste kennismaking.'
                      : 'Thank you for your request. We will call you back at your preferred time for an initial introduction.'
                    : t.form.successMessage}
                </p>
                <button
                  type="button"
                  onClick={() => setIsSuccess(false)}
                  className="mt-6 text-vovon-600 font-medium hover:underline cursor-pointer"
                >
                  {t.form.sendAnother}
                </button>
              </div>
            ) : (
              <form
                name="contact"
                method="POST"
                data-netlify="true"
                data-netlify-honeypot="bot-field"
                onSubmit={handleSubmit}
                className="space-y-5"
              >
                {/* Netlify Form identifier */}
                <input type="hidden" name="form-name" value="contact" />
                <input
                  type="hidden"
                  name="contactType"
                  value={contactMode === 'callback' ? 'Terugbelverzoek (15 min)' : 'Bericht'}
                />
                <input type="hidden" name="preferredTime" value={preferredTime} />

                {/* Netlify Honeypot field for bot spam prevention */}
                <p className="hidden" aria-hidden="true">
                  <label>
                    Don’t fill this out if you're human:{' '}
                    <input
                      name="bot-field"
                      value={botField}
                      onChange={(e) => setBotField(e.target.value)}
                    />
                  </label>
                </p>

                {/* Topic / Subject selector */}
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-slate-700 mb-1">
                    {isNl ? 'Onderwerp' : 'Topic'}
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={selectedTopic}
                    onChange={(e) => setSelectedTopic(e.target.value as ContactTopicKey)}
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 bg-white text-slate-900 focus:ring-2 focus:ring-vovon-500 focus:border-vovon-500 transition-colors outline-none"
                  >
                    {TOPIC_OPTIONS[language].map((opt) => (
                      <option key={opt.key} value={opt.key}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Preferred callback time window */}
                {contactMode === 'callback' && (
                  <div>
                    <span className="block text-sm font-medium text-slate-700 mb-1.5">
                      {isNl ? 'Voorkeurstijdstip voor bellen' : 'Preferred call window'}
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {TIME_SLOTS[language].map((slot) => (
                        <button
                          key={slot.key}
                          type="button"
                          onClick={() => setPreferredTime(slot.key)}
                          className={`px-3 py-2 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                            preferredTime === slot.key
                              ? 'bg-vovon-50 border-vovon-600 text-vovon-700'
                              : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                          }`}
                        >
                          {slot.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">
                    {t.form.name}
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 bg-white focus:ring-2 focus:ring-vovon-500 focus:border-vovon-500 transition-colors outline-none"
                    placeholder={isNl ? 'Uw naam' : 'Your full name'}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">
                      {t.form.email}
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required={contactMode === 'message'}
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 bg-white focus:ring-2 focus:ring-vovon-500 focus:border-vovon-500 transition-colors outline-none"
                      placeholder={isNl ? 'naam@organisatie.nl' : 'name@organization.com'}
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-1">
                      {t.form.phone} {contactMode === 'callback' ? '*' : ''}
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required={contactMode === 'callback'}
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 bg-white focus:ring-2 focus:ring-vovon-500 focus:border-vovon-500 transition-colors outline-none"
                      placeholder="+31 6 12345678"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-1">
                    {contactMode === 'callback'
                      ? isNl
                        ? 'Korte toelichting (optioneel)'
                        : 'Brief note (optional)'
                      : t.form.message}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required={contactMode === 'message'}
                    rows={contactMode === 'callback' ? 3 : 4}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 bg-white focus:ring-2 focus:ring-vovon-500 focus:border-vovon-500 transition-colors outline-none resize-none"
                    placeholder={
                      contactMode === 'callback'
                        ? isNl
                          ? 'Bijv. locatie, gemeente of korte vraag...'
                          : 'E.g. location, municipality, or short question...'
                        : t.form.messagePlaceholder
                    }
                  />
                </div>

                {submitError && (
                  <div
                    role="alert"
                    className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs sm:text-sm space-y-2"
                  >
                    <div className="flex items-start gap-2.5">
                      <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                      <p className="leading-relaxed">{submitError}</p>
                    </div>
                    <div className="flex flex-wrap gap-3 pl-6">
                      <a
                        href={`mailto:info@vovon.nl?subject=${encodeURIComponent(
                          TOPIC_OPTIONS[language].find((o) => o.key === selectedTopic)?.label || 'Contact VOVON'
                        )}&body=${encodeURIComponent(formData.message)}`}
                        className="font-semibold text-vovon-700 hover:underline"
                      >
                        {isNl ? 'Direct mailen →' : 'Email directly →'}
                      </a>
                      <a href="tel:+31611692001" className="font-semibold text-vovon-700 hover:underline">
                        {isNl ? 'Direct bellen →' : 'Call directly →'}
                      </a>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full flex items-center justify-center gap-2 px-8 py-4 border border-transparent text-base font-medium rounded-lg text-white bg-vovon-600 hover:bg-vovon-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-vovon-500 transition-all cursor-pointer ${
                    isSubmitting ? 'opacity-75 cursor-not-allowed' : ''
                  }`}
                >
                  {contactMode === 'callback' ? (
                    <PhoneCall className="w-4 h-4" />
                  ) : (
                    <Send className="w-4 h-4" />
                  )}
                  <span>
                    {isSubmitting
                      ? t.form.sending
                      : contactMode === 'callback'
                        ? isNl
                          ? 'Terugbelverzoek versturen'
                          : 'Request Callback'
                        : t.form.submit}
                  </span>
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
