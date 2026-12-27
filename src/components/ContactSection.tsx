import { useState, type FormEvent } from 'react';
import { Phone, CheckCircle2 } from 'lucide-react';
import { REGIONS, INDUSTRIES } from '../data/siteData';

interface FormState {
  region: string;
  industry: string;
  company: string;
  title: string;
  firstName: string;
  lastName: string;
  city: string;
  zip: string;
  phone: string;
  email: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  region: '',
  industry: '',
  company: '',
  title: '',
  firstName: '',
  lastName: '',
  city: '',
  zip: '',
  phone: '',
  email: '',
  message: '',
};

export function ContactSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [error, setError] = useState<string>('');
  const [submitted, setSubmitted] = useState<boolean>(false);

  const updateField = (key: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (error) setError('');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (
      !form.region ||
      !form.industry ||
      !form.firstName.trim() ||
      !form.lastName.trim() ||
      !form.city.trim() ||
      !form.zip.trim() ||
      !form.phone.trim() ||
      !form.email.trim() ||
      !form.message.trim()
    ) {
      setError('Please fill in all required fields marked with *.');
      return;
    }

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim());
    if (!emailOk) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');
    setSubmitted(true);
    setForm(INITIAL_FORM);
  };

  const inputClass =
    'w-full rounded-[4px] border border-[#d2d6e7] bg-white px-3.5 py-2.5 text-[13px] text-[#121212] placeholder-[#6b7280] transition-colors focus:border-[#1d6e6a] focus:outline-none focus:ring-1 focus:ring-[#1d6e6a]';

  return (
    <section id="contact" className="bg-[#f8f8f8] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column Info */}
          <div className="flex flex-col justify-center lg:col-span-5">
            <p className="text-[11px] font-bold tracking-[0.12em] text-[#121212]">
              GET IN TOUCH
            </p>
            <h2 className="mt-1.5 text-[28px] font-extrabold tracking-tight text-[#1d6e6a] sm:text-[34px]">
              SEND US MESSAGE
            </h2>
            <p className="mt-4 max-w-md text-[14px] leading-relaxed text-[#3a3f47]">
              Please complete all fields marked with * so that we can get back to you as
              soon as possible.
            </p>

            <div className="mt-8 flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#1d6e6a] text-white shadow-md">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[12px] font-medium text-[#3a3f47]">
                  If You Have Any Questions Call Us On
                </p>
                <a
                  href="tel:+919824548916"
                  className="mt-0.5 block text-[22px] font-extrabold tracking-tight text-[#1d6e6a] transition-colors hover:text-[#155350] tabular-nums"
                >
                  +91 98 24 548916
                </a>
              </div>
            </div>
          </div>

          {/* Right Column Form */}
          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <select
                  aria-label="Select Region or Country"
                  value={form.region}
                  onChange={(e) => updateField('region', e.target.value)}
                  className={inputClass}
                  required
                >
                  <option value="">Select Region/Land *</option>
                  {REGIONS.map((region) => (
                    <option key={region} value={region}>
                      {region}
                    </option>
                  ))}
                </select>

                <select
                  aria-label="Please Select Your Industry"
                  value={form.industry}
                  onChange={(e) => updateField('industry', e.target.value)}
                  className={inputClass}
                  required
                >
                  <option value="">Please Select Your Industry *</option>
                  {INDUSTRIES.map((industry) => (
                    <option key={industry} value={industry}>
                      {industry}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  placeholder="Company"
                  value={form.company}
                  onChange={(e) => updateField('company', e.target.value)}
                  className={inputClass}
                />
                <input
                  type="text"
                  placeholder="Title"
                  value={form.title}
                  onChange={(e) => updateField('title', e.target.value)}
                  className={inputClass}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  placeholder="First Name *"
                  value={form.firstName}
                  onChange={(e) => updateField('firstName', e.target.value)}
                  className={inputClass}
                  required
                />
                <input
                  type="text"
                  placeholder="Last Name *"
                  value={form.lastName}
                  onChange={(e) => updateField('lastName', e.target.value)}
                  className={inputClass}
                  required
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  placeholder="City *"
                  value={form.city}
                  onChange={(e) => updateField('city', e.target.value)}
                  className={inputClass}
                  required
                />
                <input
                  type="text"
                  placeholder="ZIP *"
                  value={form.zip}
                  onChange={(e) => updateField('zip', e.target.value)}
                  className={inputClass}
                  required
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input
                  type="tel"
                  placeholder="Phone *"
                  value={form.phone}
                  onChange={(e) => updateField('phone', e.target.value)}
                  className={inputClass}
                  required
                />
                <input
                  type="email"
                  placeholder="Email *"
                  value={form.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  className={inputClass}
                  required
                />
              </div>

              <textarea
                rows={4}
                placeholder="Message *"
                value={form.message}
                onChange={(e) => updateField('message', e.target.value)}
                className={`${inputClass} resize-y`}
                required
              />

              <p className="text-[11px] leading-relaxed text-[#525864]">
                Commonly used in aircraft manufacturing due to their ability to form
                strong bonds with composite materials, metals, and plastics. They also
                offer resistance to extreme temperature conditions.
              </p>

              {error && (
                <p
                  role="alert"
                  className="rounded-md border border-red-200 bg-red-50 px-4 py-2.5 text-[13px] font-medium text-red-700"
                >
                  {error}
                </p>
              )}

              {submitted && (
                <div
                  role="status"
                  className="flex items-center gap-2.5 rounded-md border border-[#1d6e6a]/30 bg-[#e6f3f2] px-4 py-3 text-[13px] font-medium text-[#155350]"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1d6e6a]" />
                  <span>
                    Thank you! Your inquiry has been received. Our technical team will
                    respond shortly.
                  </span>
                </div>
              )}

              <div className="pt-1">
                <button
                  type="submit"
                  className="cursor-pointer rounded-[4px] bg-[#121212] px-7 py-2.5 text-[13px] font-semibold tracking-wide text-white transition-colors hover:bg-[#1d6e6a]"
                >
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
