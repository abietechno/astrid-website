'use client';

import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, Mail, MapPin, Send } from 'lucide-react';
import { motion } from 'motion/react';

const CATEGORIES = [
  'Undangan Konser',
  'Kolaborasi Musik',
  'Pers & Media',
  'Lainnya',
] as const;

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState<string>(CATEGORIES[0]);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successRef, setSuccessRef] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessRef(null);
    setSubmitting(true);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, category, message }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        referenceId?: string;
        error?: string;
      };

      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || 'Gagal mengirim pesan. Mohon periksa isian Anda.');
      } else {
        setSuccessRef(data.referenceId || 'AB-TERKIRIM');
        setName('');
        setEmail('');
        setMessage('');
      }
    } catch {
      setErrorMsg('Koneksi terputus. Silakan coba beberapa saat lagi.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="kontak"
      className="py-12 sm:py-20 scroll-mt-16 border-t border-black/[0.07] dark:border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <div className="space-y-1.5">
              <p className="text-xs font-medium tracking-wide text-[#8E652B] dark:text-[#D4AF63]">
                Kontak &amp; Booking
              </p>
              <h2 className="font-editorial text-3xl sm:text-5xl font-medium tracking-tight text-zinc-950 dark:text-zinc-50 text-balance">
                Hubungi Manajemen
              </h2>
            </div>

            <div className="cupertino-glass rounded-3xl p-5 space-y-4">
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl cupertino-glass-subtle flex items-center justify-center shrink-0 text-[#8E652B] dark:text-[#D4AF63]">
                  <Mail className="w-4 h-4" />
                </div>
                <p className="text-sm font-medium text-zinc-950 dark:text-zinc-100 break-all">
                  manajemen@astridbasjar.id
                </p>
              </div>

              <div className="border-t border-black/[0.06] dark:border-white/[0.08] pt-4 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl cupertino-glass-subtle flex items-center justify-center shrink-0 text-[#8E652B] dark:text-[#D4AF63]">
                  <MapPin className="w-4 h-4" />
                </div>
                <p className="text-sm font-medium text-zinc-950 dark:text-zinc-100">
                  Jakarta Selatan, Indonesia
                </p>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 cupertino-glass rounded-3xl p-6 sm:p-7"
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                  >
                    Nama
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Nama lengkap"
                    className="w-full px-4 py-3 rounded-xl cupertino-glass-subtle text-sm text-zinc-950 dark:text-zinc-50 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#8E652B] dark:focus:ring-[#D4AF63] transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nama@email.com"
                    className="w-full px-4 py-3 rounded-xl cupertino-glass-subtle text-sm text-zinc-950 dark:text-zinc-50 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#8E652B] dark:focus:ring-[#D4AF63] transition-all"
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((cat) => {
                  const active = category === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategory(cat)}
                      aria-pressed={active}
                      className={`px-3.5 py-2 rounded-xl text-xs font-medium transition-all whitespace-nowrap shrink-0 min-h-[38px] ${
                        active
                          ? 'bg-zinc-950 text-zinc-50 dark:bg-zinc-100 dark:text-zinc-950 shadow-sm'
                          : 'cupertino-glass-subtle text-zinc-700 dark:text-zinc-300 hover:bg-black/5 dark:hover:bg-white/10'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                >
                  Pesan
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Detail jadwal atau kolaborasi..."
                  className="w-full px-4 py-3 rounded-xl cupertino-glass-subtle text-sm text-zinc-950 dark:text-zinc-50 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#8E652B] dark:focus:ring-[#D4AF63] transition-all resize-y"
                />
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/25 text-rose-700 dark:text-rose-300 text-xs font-medium"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {successRef && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-800 dark:text-emerald-300 text-xs font-medium"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>
                    Pesan diterima (<span className="font-tabular">{successRef}</span>).
                  </span>
                </div>
              )}

              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2.5 px-6 py-3 rounded-2xl text-sm font-semibold bg-zinc-950 text-zinc-50 dark:bg-zinc-100 dark:text-zinc-950 hover:opacity-90 active:scale-[0.98] disabled:opacity-50 transition-all whitespace-nowrap shrink-0 min-h-[44px]"
                >
                  <Send className="w-4 h-4" />
                  <span>{submitting ? 'Mengirim...' : 'Kirim Pesan'}</span>
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
