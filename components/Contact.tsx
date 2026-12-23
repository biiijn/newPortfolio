import React, { useState } from 'react';
import { GitHubIcon, LinkedInIcon, MailIcon, PhoneIcon } from './Icons';
import { MagneticWrapper, RevealBlock } from './MotionPrimitives';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [submittedName, setSubmittedName] = useState('');

  const FORMSPREE_ID_OR_URL = 'mnjnlvbw';

  const resetForm = () => {
    setFormData({ name: '', email: '', message: '' });
    setSubmittedName('');
    setStatus('idle');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setStatus('sending');

    try {
      const endpoint = FORMSPREE_ID_OR_URL.startsWith('http')
        ? FORMSPREE_ID_OR_URL
        : `https://formspree.io/f/${FORMSPREE_ID_OR_URL}`;

      const deliveryResponse = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: `Portfolio: Message from ${formData.name}`,
        }),
      });

      if (!deliveryResponse.ok) {
        throw new Error('Formspree delivery failed');
      }

      setSubmittedName(formData.name);
      setStatus('success');
    } catch (error) {
      console.error('Form submission error:', error);
      setStatus('error');
    }
  };

  return (
    <footer
      id="contact"
      className="relative mt-16 md:mt-24 overflow-hidden bg-[#EE5A2C] text-white scroll-mt-20"
    >
      {/* Blurry Orange CSS Mesh Gradient Layer */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute -top-32 -left-24 w-[520px] h-[520px] rounded-full blur-[110px] opacity-80"
          style={{ background: '#FF8457' }}
        />
        <div
          className="absolute top-1/3 -right-32 w-[620px] h-[620px] rounded-full blur-[120px] opacity-85"
          style={{ background: '#C6360D' }}
        />
        <div
          className="absolute bottom-0 left-1/3 w-[560px] h-[420px] rounded-full blur-[120px] opacity-60"
          style={{ background: '#FF9A6E' }}
        />
      </div>

      <div className="relative z-10 max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-12 pt-20 md:pt-28">
        {/* Heading */}
        <div className="max-w-4xl mx-auto text-center mb-12 md:mb-16">
          <RevealBlock direction="up" delay={30}>
            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-white/15 border border-white/25 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-white mb-6">
              Available for New Projects · Kochi, India
            </span>

            <h2
              className="font-display font-extrabold uppercase tracking-[-0.04em] leading-[0.92] text-white"
              style={{
                fontSize: 'clamp(2.65rem, 6.8vw, 5.75rem)',
                textWrap: 'balance',
              }}
            >
              LET&apos;S WORK TOGETHER
            </h2>
          </RevealBlock>
        </div>

        {/* Centered White Form Card */}
        {status === 'success' ? (
          <div className="max-w-lg mx-auto bg-white text-ink border border-black/[0.06] p-8 md:p-10 rounded-3xl shadow-[0_32px_64px_-24px_rgba(18,18,18,0.35)] text-center">
            <div className="w-14 h-14 bg-primary/10 border border-primary/20 text-primary rounded-2xl flex items-center justify-center mx-auto mb-6">
              <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-2xl font-extrabold text-ink mb-3 font-display tracking-tight">
              Message Sent
            </h3>
            <p className="text-ink-muted leading-relaxed text-sm md:text-base mb-6">
              Thanks for reaching out{submittedName ? `, ${submittedName}` : ''}. Your note has been delivered directly to my inbox—I usually respond within one business day.
            </p>
            <button
              type="button"
              onClick={resetForm}
              className="w-full py-3.5 bg-ink text-white rounded-full font-semibold text-sm hover:bg-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              Send Another Message
            </button>
          </div>
        ) : (
          <RevealBlock direction="up" delay={110}>
            <div className="max-w-2xl mx-auto bg-white text-ink rounded-3xl p-6 sm:p-10 shadow-[0_32px_64px_-24px_rgba(18,18,18,0.35)] border border-black/[0.06]">
              <p className="text-ink-muted mb-7 text-sm md:text-base leading-relaxed">
                Have a mobile product, healthcare workflow, or Flutter engineering role in mind? Send a direct note below.
              </p>

              <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4 text-left">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-name"
                      className="text-[11px] font-mono uppercase tracking-wider text-ink-subtle block"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      required
                      type="text"
                      placeholder="Your name"
                      className="w-full px-4 py-3.5 bg-paper border border-black/[0.1] rounded-2xl text-ink placeholder:text-ink-subtle/75 focus:border-primary focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/25 transition-colors text-sm md:text-base"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-email"
                      className="text-[11px] font-mono uppercase tracking-wider text-ink-subtle block"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      required
                      type="email"
                      placeholder="you@company.com"
                      className="w-full px-4 py-3.5 bg-paper border border-black/[0.1] rounded-2xl text-ink placeholder:text-ink-subtle/75 focus:border-primary focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/25 transition-colors text-sm md:text-base"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-message"
                    className="text-[11px] font-mono uppercase tracking-wider text-ink-subtle block"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    placeholder="Tell me about your mobile app or engineering role..."
                    className="w-full px-4 py-3.5 bg-paper border border-black/[0.1] rounded-2xl text-ink placeholder:text-ink-subtle/75 focus:border-primary focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/25 transition-colors resize-none text-sm md:text-base"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  />
                </div>

                <MagneticWrapper className="w-full mt-2">
                  <button
                    disabled={status === 'sending'}
                    type="submit"
                    className="w-full flex items-center justify-center gap-2.5 px-6 py-4 bg-ink text-white font-semibold rounded-full hover:bg-primary transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    {status === 'sending' ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Sending Message...</span>
                      </>
                    ) : (
                      <>
                        <MailIcon className="w-4 h-4" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </MagneticWrapper>

                {status === 'error' && (
                  <div
                    role="alert"
                    className="p-3.5 bg-red-50 border border-red-200 text-red-700 text-xs font-medium rounded-2xl text-center"
                  >
                    Delivery failed. Please email me directly at bijinbiju968@gmail.com.
                  </div>
                )}
              </form>
            </div>
          </RevealBlock>
        )}

        {/* Footer Links Strip */}
        <div className="mt-16 pt-10 border-t border-white/20 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-3">
            {[
              { icon: GitHubIcon, url: 'https://github.com/biiijn', label: 'GitHub' },
              { icon: LinkedInIcon, url: 'https://www.linkedin.com/in/bijin-b-', label: 'LinkedIn' },
              { icon: MailIcon, url: 'mailto:bijinbiju968@gmail.com', label: 'Email' },
              { icon: PhoneIcon, url: 'tel:+918590637798', label: 'Call' },
            ].map((item) => (
              <a
                key={item.label}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.label}
                className="w-11 h-11 rounded-full bg-white/15 border border-white/25 flex items-center justify-center text-white hover:bg-white hover:text-ink transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <item.icon className="w-5 h-5" />
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-wider text-white/85">
            <span>Bijin B</span>
            <span aria-hidden="true">·</span>
            <span>Kochi, India</span>
            <span aria-hidden="true">·</span>
            <span>©2026</span>
          </div>
        </div>
      </div>

      {/* Giant "BIJIN" Wordmark Fully Visible with Bottom Padding */}
      <div
        aria-hidden="true"
        className="relative z-10 max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-12 pt-10 sm:pt-14 pb-12 sm:pb-16 select-none pointer-events-none flex justify-center"
      >
        <p className="font-display font-extrabold uppercase tracking-[-0.05em] leading-[0.92] text-[clamp(4.5rem,21vw,19rem)] text-white/95 whitespace-nowrap">
          BIJIN
        </p>
      </div>
    </footer>
  );
};

export default Contact;