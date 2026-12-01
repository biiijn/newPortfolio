import React, { useState } from 'react';
import { GitHubIcon, LinkedInIcon, MailIcon, PhoneIcon, SparklesIcon } from './Icons';
import { MagneticWrapper, RevealBlock } from './MotionPrimitives';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [aiResponse, setAiResponse] = useState('');

  const FORMSPREE_ID_OR_URL = 'mnjnlvbw';

  const resetForm = () => {
    setFormData({ name: '', email: '', message: '' });
    setAiResponse('');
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

      let replyText = "Message received! I've notified Bijin.";
      try {
        const aiResponseResult = await fetch('/api/contact/ack', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: formData.name, message: formData.message }),
        });
        if (aiResponseResult.ok) {
          const aiData = await aiResponseResult.json();
          if (aiData.reply) {
            replyText = aiData.reply;
          }
        }
      } catch {
        // Fallback reply already set
      }

      setAiResponse(replyText);
      setStatus('success');
    } catch (error) {
      console.error('Form submission error:', error);
      setStatus('error');
    }
  };

  return (
    <footer className="mt-16 md:mt-24 py-16 md:py-24 bg-ivory-surface/75 border-t border-ink/[0.09] relative overflow-hidden">
      <div className="max-w-3xl mx-auto px-6 sm:px-10 text-center relative z-10">
        <RevealBlock direction="up" delay={40}>
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-primary font-medium mb-4">
            Available for New Projects · Kochi, India
          </p>

          <h2
            className="text-3xl md:text-5xl font-extrabold text-ink font-display mb-5 tracking-tight leading-tight"
            style={{ textWrap: 'balance' }}
          >
            Let&apos;s Build Something <span className="text-primary">Remarkable</span>.
          </h2>
        </RevealBlock>

        {status === 'success' ? (
          <div className="max-w-lg mx-auto mt-8 bg-ivory border border-ink/[0.1] p-8 md:p-10 rounded-2xl animate-modal-in">
            <div className="w-14 h-14 bg-primary/10 border border-primary/25 text-primary rounded-2xl flex items-center justify-center mx-auto mb-6">
              <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-ink mb-4 font-display">
              Message Delivered
            </h3>
            <div className="bg-ivory-surface p-5 rounded-xl mb-6 border border-ink/[0.09] text-left">
              <span className="text-xs font-mono text-primary font-medium block mb-1.5">
                AI Assistant
              </span>
              <p className="text-ink-muted leading-relaxed text-sm md:text-base">
                &ldquo;{aiResponse}&rdquo;
              </p>
            </div>
            <button
              type="button"
              onClick={resetForm}
              className="w-full py-3.5 bg-primary text-[#FFFBF7] rounded-xl font-semibold text-sm hover:bg-secondary transition-colors"
            >
              Send Another Message
            </button>
          </div>
        ) : (
          <RevealBlock direction="up" delay={120}>
            <div className="max-w-2xl mx-auto">
              <p className="text-ink-muted mb-10 text-sm md:text-base max-w-lg mx-auto leading-relaxed">
                Send a message below or connect directly. My AI assistant will confirm delivery right away.
              </p>

              <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4 text-left">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-name"
                      className="text-xs font-mono text-ink-subtle block"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      required
                      type="text"
                      placeholder="John Doe"
                      className="w-full px-4 py-3.5 bg-ivory border border-ink/[0.12] rounded-xl text-ink placeholder:text-ink-subtle/70 focus:border-primary focus:outline-none transition-colors text-sm md:text-base"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-email"
                      className="text-xs font-mono text-ink-subtle block"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      required
                      type="email"
                      placeholder="john@example.com"
                      className="w-full px-4 py-3.5 bg-ivory border border-ink/[0.12] rounded-xl text-ink placeholder:text-ink-subtle/70 focus:border-primary focus:outline-none transition-colors text-sm md:text-base"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-message"
                    className="text-xs font-mono text-ink-subtle block"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    placeholder="Tell me about your mobile app or engineering role..."
                    className="w-full px-4 py-3.5 bg-ivory border border-ink/[0.12] rounded-xl text-ink placeholder:text-ink-subtle/70 focus:border-primary focus:outline-none transition-colors resize-none text-sm md:text-base"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  />
                </div>

                <MagneticWrapper className="w-full mt-2">
                  <button
                    disabled={status === 'sending'}
                    type="submit"
                    className="w-full flex items-center justify-center gap-2.5 px-6 py-4 bg-primary text-[#FFFBF7] font-semibold rounded-xl hover:bg-secondary transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {status === 'sending' ? (
                      <>
                        <div className="w-4 h-4 border-2 border-[#FFFBF7]/30 border-t-[#FFFBF7] rounded-full animate-spin" />
                        <span>Sending Message...</span>
                      </>
                    ) : (
                      <>
                        <SparklesIcon className="w-4 h-4" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </MagneticWrapper>

                {status === 'error' && (
                  <div className="p-3.5 bg-red-500/10 border border-red-600/30 text-red-700 text-xs font-medium rounded-xl text-center">
                    Delivery failed. Please try direct email below.
                  </div>
                )}
              </form>
            </div>
          </RevealBlock>
        )}

        <div className="mt-16 pt-12 border-t border-ink/[0.09] flex flex-col items-center gap-8">
          <div className="flex flex-wrap items-center justify-center gap-5">
            {[
              { icon: GitHubIcon, url: 'https://github.com/biiijn', label: 'GitHub' },
              { icon: LinkedInIcon, url: 'https://www.linkedin.com/in/bijin-b-', label: 'LinkedIn' },
              { icon: MailIcon, url: 'mailto:bijinbiju968@gmail.com', label: 'Email' },
              { icon: PhoneIcon, url: 'tel:8590637798', label: 'Call' },
            ].map((item, idx) => (
              <a
                key={idx}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.label}
                className="w-11 h-11 rounded-xl bg-ivory border border-ink/[0.1] flex items-center justify-center text-ink-muted hover:text-primary hover:border-primary/50 hover:-translate-y-0.5 transition-all duration-200"
              >
                <item.icon className="w-5 h-5" />
              </a>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 text-xs text-ink-subtle">
            <span className="font-display font-bold text-ink">
              Bijin B<span className="text-primary">.</span>
            </span>
            <span className="hidden sm:inline" aria-hidden="true">·</span>
            <span>Kochi, India · {new Date().getFullYear()}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Contact;