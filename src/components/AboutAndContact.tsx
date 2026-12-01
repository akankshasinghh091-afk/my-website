import { ArrowUpRight, CheckCircle2, Facebook, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { FormEvent, useState } from 'react';

const INSTAGRAM_URL = 'https://www.instagram.com/theoffmode_11/?hl=en';
const FACEBOOK_URL = 'https://www.facebook.com/profile.php?id=61596636281242';

export function AboutAndContact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [interest, setInterest] = useState('General Styling');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <>
      {/* 05. About OFFMODE Section */}
      <section id="about" className="border-b border-black/10 bg-[#0D0D0F] text-[#FAFAFA]">
        <div className="mx-auto max-w-[1360px] px-4 py-16 sm:px-6 sm:py-20 lg:px-10 lg:py-24">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs font-medium text-[#A1A1AA]">05. About OFFMODE</p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#FAFAFA] sm:text-4xl text-balance">
                Born in Surat. Built for the bold and unbothered.
              </h2>
            </div>

            <div className="space-y-6 lg:col-span-7">
              <p className="text-base leading-relaxed text-[#D4D4D8] sm:text-lg">
                OFFMODE started in Surat, Gujarat—India&apos;s textile powerhouse—with a simple
                conviction: Gen-Z fashion should feel experimental, expressive, and sharply tailored
                without demanding luxury-tier budgets.
              </p>
              <p className="text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                Whether it&apos;s a relaxed suede shaket, a layered knit shirt, or colourblocked
                streetwear for kids, every drop balances everyday wearability with clean modern cuts.
                When the clock hits your time, switch off the routine and step into OFFMODE.
              </p>

              <div className="grid grid-cols-1 gap-6 border-t border-white/15 pt-8 sm:grid-cols-3">
                <div>
                  <p className="font-display text-xl font-bold text-[#FAFAFA]">Men, Women &amp; Kids</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
                    Cohesive silhouettes scaled across every age and fit preference.
                  </p>
                </div>
                <div>
                  <p className="font-display text-xl font-bold text-[#FAFAFA]">Surat Craft</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
                    Designed and dispatched directly from Gujarat&apos;s fabric heartland.
                  </p>
                </div>
                <div>
                  <p className="font-display text-xl font-bold text-[#FAFAFA]">Honest Pricing</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
                    Experimental street drops starting at ₹179 with zero middleman markup.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 06. Contact & Instagram Section */}
      <section id="contact" className="border-b border-black/10 bg-[#FAFAFA]">
        <div className="mx-auto max-w-[1360px] px-4 py-16 sm:px-6 sm:py-20 lg:px-10 lg:py-24">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Studio Details & Instagram */}
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <p className="font-mono text-xs font-medium text-[#52525B]">06. Connect</p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0D0D0F] sm:text-4xl text-balance">
                  Visit our Surat studio or slide into our DMs.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#52525B] sm:text-base">
                  Questions on sizing, bulk studio styling, or upcoming seasonal drops? Reach the
                  OFFMODE team directly.
                </p>

                <div className="mt-8 space-y-4 border-t border-black/10 pt-6 text-sm text-[#3F3F46]">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0D0D0F]" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-[#0D0D0F]">OFFMODE Flagship Studio</p>
                      <p className="text-[#52525B]">
                        Plot 42, Vesu Textile Avenue, Ring Road, Surat, Gujarat 395007
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4 shrink-0 text-[#0D0D0F]" aria-hidden="true" />
                    <a
                      href="mailto:hello@offmode.in"
                      className="font-medium text-[#0D0D0F] hover:underline"
                    >
                      hello@offmode.in
                    </a>
                  </div>

                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 shrink-0 text-[#0D0D0F]" aria-hidden="true" />
                    <span className="font-mono text-xs text-[#3F3F46]">
                      +91 261 240 8810 · Mon–Sat, 10:00 AM – 7:30 PM IST
                    </span>
                  </div>
                </div>
              </div>

              {/* Social Media Profiles */}
              <div className="mt-8 space-y-3 rounded-[20px] border border-black/12 bg-[#F2F1EE] p-5">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <a
                      href={INSTAGRAM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="OFFMODE on Instagram"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0D0D0F] text-[#FAFAFA] transition-colors hover:bg-[#C93424]"
                    >
                      <Instagram className="h-5 w-5" aria-hidden="true" />
                    </a>
                    <div>
                      <p className="font-display text-sm font-bold text-[#0D0D0F]">@theoffmode_11</p>
                      <p className="text-xs text-[#52525B]">Instagram · Daily fits &amp; drop alerts</p>
                    </div>
                  </div>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[12px] bg-[#0D0D0F] px-4 py-2 text-xs font-semibold text-[#FAFAFA] whitespace-nowrap shrink-0 transition-colors hover:bg-[#C93424]"
                  >
                    <span>Instagram</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>

                <div className="flex items-center justify-between gap-4 border-t border-black/10 pt-3">
                  <div className="flex items-center gap-3">
                    <a
                      href={FACEBOOK_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="OFFMODE on Facebook"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0D0D0F] text-[#FAFAFA] transition-colors hover:bg-[#C93424]"
                    >
                      <Facebook className="h-5 w-5" aria-hidden="true" />
                    </a>
                    <div>
                      <p className="font-display text-sm font-bold text-[#0D0D0F]">OFFMODE</p>
                      <p className="text-xs text-[#52525B]">Facebook · Community &amp; seasonal edits</p>
                    </div>
                  </div>
                  <a
                    href={FACEBOOK_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[12px] border border-[#0D0D0F]/25 bg-[#FAFAFA] px-4 py-2 text-xs font-semibold text-[#0D0D0F] whitespace-nowrap shrink-0 transition-colors hover:border-[#0D0D0F] hover:bg-[#0D0D0F] hover:text-[#FAFAFA]"
                  >
                    <span>Facebook</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {/* Working Inquiry Form */}
            <div className="rounded-[20px] border border-black/12 bg-[#F2F1EE] p-6 sm:p-8 lg:col-span-7">
              {submitted ? (
                <div className="flex h-full flex-col justify-center py-8">
                  <div className="flex items-center gap-2.5 text-[#0D0D0F]">
                    <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                    <h3 className="font-display text-xl font-bold">Message Received</h3>
                  </div>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-[#3F3F46]">
                    Our Surat studio team will respond within 1 business day. Keep an eye on
                    @theoffmode_11 for early drop access.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-6 inline-flex min-h-[42px] w-fit items-center justify-center rounded-[12px] border border-[#0D0D0F] px-5 py-2 text-xs font-semibold text-[#0D0D0F] hover:bg-[#0D0D0F] hover:text-[#FAFAFA] cursor-pointer"
                  >
                    Send Another Note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-5">
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#0D0D0F]">
                      Send an Inquiry
                    </h3>
                    <p className="mt-1 text-xs text-[#52525B]">
                      Size advice, order support, or styling collaborations.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-semibold text-[#0D0D0F]">
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Diya Mehta"
                        className="mt-1.5 w-full rounded-[12px] border border-black/15 bg-[#FAFAFA] px-3.5 py-2.5 text-sm text-[#0D0D0F] focus:border-[#0D0D0F] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-semibold text-[#0D0D0F]">
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="diya@example.com"
                        className="mt-1.5 w-full rounded-[12px] border border-black/15 bg-[#FAFAFA] px-3.5 py-2.5 text-sm text-[#0D0D0F] focus:border-[#0D0D0F] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-topic" className="block text-xs font-semibold text-[#0D0D0F]">
                      Collection Interest
                    </label>
                    <select
                      id="contact-topic"
                      value={interest}
                      onChange={(e) => setInterest(e.target.value)}
                      className="mt-1.5 w-full rounded-[12px] border border-black/15 bg-[#FAFAFA] px-3.5 py-2.5 text-sm text-[#0D0D0F] focus:border-[#0D0D0F] focus:outline-none"
                    >
                      <option value="General Styling">General Styling &amp; Drops</option>
                      <option value="Men Collection">Men&apos;s Collection</option>
                      <option value="Women Collection">Women&apos;s Collection</option>
                      <option value="Kids Collection">Kids&apos; Collection</option>
                      <option value="Order & Sizing Help">Order &amp; Sizing Help</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-msg" className="block text-xs font-semibold text-[#0D0D0F]">
                      Message
                    </label>
                    <textarea
                      id="contact-msg"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us what you are looking for..."
                      className="mt-1.5 w-full rounded-[12px] border border-black/15 bg-[#FAFAFA] px-3.5 py-2.5 text-sm text-[#0D0D0F] focus:border-[#0D0D0F] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex min-h-[46px] items-center justify-center rounded-[12px] bg-[#0D0D0F] px-6 py-3 text-sm font-semibold text-[#FAFAFA] transition-colors hover:bg-[#C93424] cursor-pointer"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Editorial Footer */}
      <footer className="bg-[#FAFAFA]">
        <div className="mx-auto flex max-w-[1360px] flex-col justify-between gap-6 px-4 py-8 text-xs text-[#52525B] sm:flex-row sm:items-center sm:px-6 lg:px-10">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-display text-sm font-extrabold text-[#0D0D0F]">OFFMODE</span>
            <span aria-hidden="true">·</span>
            <span>Surat, Gujarat, India</span>
            <span aria-hidden="true">·</span>
            <span>© {new Date().getFullYear()} OFFMODE. All rights reserved.</span>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <a href="#featured" className="hover:text-[#0D0D0F]">
              Featured
            </a>
            <a href="#men" className="hover:text-[#0D0D0F]">
              Men
            </a>
            <a href="#women" className="hover:text-[#0D0D0F]">
              Women
            </a>
            <a href="#kids" className="hover:text-[#0D0D0F]">
              Kids
            </a>
            <a href="#about" className="hover:text-[#0D0D0F]">
              About
            </a>
            <a href="#contact" className="hover:text-[#0D0D0F]">
              Contact
            </a>

            <div className="flex items-center gap-2 border-l border-black/12 pl-4">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow OFFMODE on Instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/12 bg-[#F2F1EE] text-[#0D0D0F] transition-colors hover:border-[#0D0D0F] hover:bg-[#0D0D0F] hover:text-[#FAFAFA]"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow OFFMODE on Facebook"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/12 bg-[#F2F1EE] text-[#0D0D0F] transition-colors hover:border-[#0D0D0F] hover:bg-[#0D0D0F] hover:text-[#FAFAFA]"
              >
                <Facebook className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
