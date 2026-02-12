import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle, Github, Linkedin } from 'lucide-react';
import emailjs from '@emailjs/browser';
import { useLanguage } from '../contexts/LanguageContext';

export default function ContactPage() {
  const { t, language } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(false);

    const templateParams = {
      from_name: formData.name || 'Not provided',
      company_name: formData.company || 'Not provided',
      from_email: formData.email || 'Not provided',
      message: formData.message || 'No message',
      reply_to: formData.email || 'noreply@example.com',
    };

    emailjs
      .send(
        'service_82yor2j',
        'template_9unwmsi',
        templateParams,
        'x0ymB1CKPKgq43J8V'
      )
      .then(() => {
        setIsSubmitting(false);
        setIsSubmitted(true);
        setFormData({ name: '', company: '', email: '', message: '' });
        setTimeout(() => setIsSubmitted(false), 5000);
      })
      .catch(() => {
        setIsSubmitting(false);
        setSubmitError(true);
        setTimeout(() => setSubmitError(false), 5000);
      });
  };

  return (
    <div className="pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="mb-16 text-center">
          <h1 className="text-4xl md:text-5xl mb-4 bg-gradient-to-r from-green-400 to-cyan-400 bg-clip-text text-transparent">
            {t('contact.title')}
          </h1>
          <p className="text-gray-400 text-lg">
            {t('contact.subtitle')}
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Column - Contact Form */}
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
            <h2 className="text-2xl mb-6">
              {language === 'en' ? 'Send Me a Message' : 'Pošaljite mi poruku'}
            </h2>

            {isSubmitted && (
              <div className="mb-6 p-4 bg-green-500/10 border border-green-500/50 rounded-lg flex items-center space-x-3">
                <CheckCircle className="text-green-400" size={24} />
                <span className="text-green-400">
                  {language === 'en'
                    ? 'Thank you! Your message has been sent successfully.'
                    : 'Hvala! Vaša poruka je uspešno poslata.'}
                </span>
              </div>
            )}

            {submitError && (
              <div className="mb-6 p-4 bg-red-500/10 border border-red-500/50 rounded-lg flex items-center space-x-3">
                <span className="text-red-400">
                  {language === 'en'
                    ? 'Something went wrong. Please try again or email me directly.'
                    : 'Nešto je pošlo po zlu. Pokušajte ponovo ili mi pišite direktno na email.'}
                </span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Field */}
              <div>
                <label htmlFor="name" className="block text-sm text-gray-400 mb-2">
                  {t('contact.form.name')}
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-blue-500/50 text-white placeholder-gray-500 transition-colors"
                  placeholder={language === 'en' ? 'John Doe' : 'Petar Petrović'}
                />
              </div>

              {/* Company Name Field */}
              <div>
                <label htmlFor="company" className="block text-sm text-gray-400 mb-2">
                  {t('contact.form.company')}
                </label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-blue-500/50 text-white placeholder-gray-500 transition-colors"
                  placeholder={language === 'en' ? 'Your Company Inc.' : 'Vaša kompanija d.o.o.'}
                />
              </div>

              {/* Email Field */}
              <div>
                <label htmlFor="email" className="block text-sm text-gray-400 mb-2">
                  {t('contact.form.email')}
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-blue-500/50 text-white placeholder-gray-500 transition-colors"
                  placeholder={language === 'en' ? 'john@company.com' : 'petar@kompanija.rs'}
                />
              </div>

              {/* Message Field */}
              <div>
                <label htmlFor="message" className="block text-sm text-gray-400 mb-2">
                  {t('contact.form.message')}
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={6}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-blue-500/50 text-white placeholder-gray-500 resize-none transition-colors"
                  placeholder={language === 'en' ? 'Tell me about your project...' : 'Recite mi o vašem projektu...'}
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full px-6 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg hover:shadow-lg hover:shadow-blue-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2 group"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>{language === 'en' ? 'Sending...' : 'Šalje se...'}</span>
                  </>
                ) : (
                  <>
                    <span>{t('contact.form.submit')}</span>
                    <Send size={20} className="group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Right Column - Contact Information */}
          <div className="space-y-8">
            {/* Contact Info Card */}
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
              <h2 className="text-2xl mb-6">{t('contact.info.title')}</h2>
              
              <div className="space-y-6">
                {/* Email */}
                <div className="flex items-start space-x-4">
                  <a
                    href="mailto:iugrinovic4@gmail.com"
                    className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center flex-shrink-0 shadow-lg shadow-blue-500/30 hover:scale-110 transition-transform cursor-pointer"
                  >
                    <Mail size={24} />
                  </a>
                  <div>
                    <h3 className="text-lg mb-1">{t('contact.info.email')}</h3>
                    <a
                      href="mailto:iugrinovic4@gmail.com"
                      className="text-gray-400 hover:text-blue-400 transition-colors"
                    >
                      iugrinovic4@gmail.com
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start space-x-4">
                  <a
                    href="tel:+381611765311"
                    className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center flex-shrink-0 shadow-lg shadow-purple-500/30 hover:scale-110 transition-transform cursor-pointer"
                  >
                    <Phone size={24} />
                  </a>
                  <div>
                    <h3 className="text-lg mb-1">{t('contact.info.phone')}</h3>
                    <a
                      href="tel:+381611765311"
                      className="text-gray-400 hover:text-purple-400 transition-colors"
                    >
                      +381 611765311
                    </a>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start space-x-4">
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Veljka+Dugosevica+32,+Petrovac+na+Mlavi+12300,+Serbia"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-teal-500 rounded-lg flex items-center justify-center flex-shrink-0 shadow-lg shadow-cyan-500/30 hover:scale-110 transition-transform cursor-pointer"
                  >
                    <MapPin size={24} />
                  </a>
                  <div>
                    <h3 className="text-lg mb-1">{t('contact.info.location')}</h3>
                    <a
                      href="https://www.google.com/maps/search/?api=1&query=Veljka+Dugosevica+32,+Petrovac+na+Mlavi+12300,+Serbia"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-cyan-400 transition-colors"
                    >
                      {language === 'en' ? 'Petrovac na Mlavi, Serbia' : 'Petrovac na Mlavi, Srbija'}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Availability Card */}
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
              <h2 className="text-2xl mb-4">
                {language === 'en' ? 'Availability' : 'Dostupnost'}
              </h2>
              <p className="text-gray-300 mb-4">
                {language === 'en' 
                  ? 'Currently working at Mainloop and open to discussing new opportunities and projects.' 
                  : 'Trenutno radim u Mainloop firmi i otvoren sam za razgovor o novim prilikama i projektima.'}
              </p>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse" />
                <span className="text-green-400">
                  {language === 'en' ? 'Open to opportunities' : 'Otvoren za prilike'}
                </span>
              </div>
            </div>

            {/* Social Links Card */}
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
              <h2 className="text-2xl mb-4">
                {language === 'en' ? 'Follow Me' : 'Pratite me'}
              </h2>
              <p className="text-gray-400 mb-6">
                {language === 'en' 
                  ? 'Connect with me on social media to stay updated with my latest work and projects.' 
                  : 'Povežite se sa mnom na društvenim mrežama da budete u toku sa mojim najnovijim radom i projektima.'}
              </p>
              <div className="flex space-x-4">
                <a
                  href="https://github.com/Ilija41"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 bg-white/5 rounded-lg border border-white/10 hover:border-blue-500/50 hover:bg-white/10 transition-all text-center flex items-center justify-center space-x-2"
                >
                  <Github size={18} />
                  <span>GitHub</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/ilija-ugrinovic-54b7a025b/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 bg-white/5 rounded-lg border border-white/10 hover:border-blue-500/50 hover:bg-white/10 transition-all text-center flex items-center justify-center space-x-2"
                >
                  <Linkedin size={18} />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}