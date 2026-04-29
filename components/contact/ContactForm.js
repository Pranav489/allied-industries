'use client'
// /components/contact/ContactForm.js
import { useState } from 'react'
import { company } from '@/lib/data'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react'

const contactItems = (c) => [
  { Icon: Mail, label: 'Email', value: c.contact.email, href: `mailto:${c.contact.email}` },
  { Icon: Phone, label: 'Phone', value: c.contact.phone, href: `tel:${c.contact.phoneRaw}` },
  { Icon: MapPin, label: 'Address', value: c.address.full, href: null },
]

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', company: '', email: '', phone: '', message: '' })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email required'
    if (!form.message.trim()) e.message = 'Message is required'
    return e
  }

  const handleSubmit = (ev) => {
    ev.preventDefault()
    const e = validate()
    if (Object.keys(e).length) { setErrors(e); return }
    setSubmitted(true)
  }

  const handleChange = (field) => (ev) => {
    setForm((f) => ({ ...f, [field]: ev.target.value }))
    setErrors((e) => ({ ...e, [field]: undefined }))
  }

  return (
    <section className="bg-white" style={{ padding: '5rem 0 6rem' }}>
      <div className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">

          {/* Left — Info */}
          <AnimatedSection preset="fadeLeft">
            <span className="section-label">Get in Touch</span>
            <span className="accent-line mt-3" />
            <h2 className="text-3xl md:text-4xl font-black mb-4" style={{ color: '#1e3a8a' }}>
              Send Us Your Drawing.<br />
              <span style={{ color: '#1d4ed8' }}>We Quote in 24 Hours.</span>
            </h2>
            <p className="text-base leading-relaxed mb-10" style={{ color: '#64748b' }}>
              Whether it's a single prototype shaft or a 10,000-piece CNC turning batch — share your requirements and we'll come back with a competitive quote and realistic lead time.
            </p>

            {/* Contact detail items */}
            <div className="flex flex-col gap-5 mb-10">
              {contactItems(company).map(({ Icon, label, value, href }) => (
                <div key={label} className="flex items-start gap-4">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: '#eff6ff', border: '1px solid #bfdbfe' }}
                  >
                    <Icon size={18} style={{ color: '#1d4ed8' }} />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-widest mb-0.5" style={{ color: '#64748b' }}>{label}</div>
                    {href ? (
                      <a href={href} className="text-sm font-medium hover:text-primary transition-colors" style={{ color: '#1e3a8a', textDecoration: 'none' }}>
                        {value}
                      </a>
                    ) : (
                      <span className="text-sm" style={{ color: '#334155' }}>{value}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Contact person */}
            <div className="rounded-xl p-5 mb-8" style={{ background: '#f0f9ff', border: '1px solid #bfdbfe' }}>
              <div className="text-xs font-bold uppercase tracking-widest mb-1" style={{ color: '#64748b' }}>Contact Person</div>
              <div className="font-bold" style={{ color: '#1e3a8a' }}>{company.contactPerson}</div>
              <div className="text-sm" style={{ color: '#64748b' }}>{company.contactPersonTitle}</div>
            </div>

            {/* Map */}
            <div className="rounded-xl overflow-hidden" style={{ height: '260px', border: '1px solid #bfdbfe' }}>
              <iframe
                src={company.mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Allied Industries location"
              />
            </div>
          </AnimatedSection>

          {/* Right — Form */}
          <AnimatedSection preset="fadeRight" delay={0.1}>
            {submitted ? (
              <div
                className="rounded-2xl p-12 flex flex-col items-center text-center"
                style={{ background: '#f0f9ff', border: '1px solid #bfdbfe' }}
              >
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mb-6"
                  style={{ background: 'linear-gradient(135deg, #1d4ed8, #0ea5e9)' }}
                >
                  <CheckCircle size={30} className="text-white" />
                </div>
                <h3 className="text-xl font-black mb-3" style={{ color: '#1e3a8a' }}>Message Sent!</h3>
                <p className="text-sm leading-relaxed" style={{ color: '#64748b' }}>
                  Thank you for reaching out to Allied Industries. We'll review your enquiry and respond within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div
                  className="px-8 py-6 rounded-t-2xl"
                  style={{ background: 'linear-gradient(135deg, #1e3a8a, #1d4ed8)' }}
                >
                  <h3 className="text-base font-bold text-white mb-0.5">Enquiry Form</h3>
                  <p className="text-xs" style={{ color: 'rgba(255,255,255,0.55)' }}>All fields marked * are required</p>
                </div>

                <div
                  className="flex flex-col gap-5 p-8 rounded-b-2xl"
                  style={{ border: '1px solid #bfdbfe', borderTop: 'none' }}
                >
                  {/* Name */}
                  <div>
                    <label className="form-label">Full Name *</label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={handleChange('name')}
                      placeholder="Your full name"
                      className="form-input"
                      style={{ borderColor: errors.name ? '#ef4444' : undefined }}
                    />
                    {errors.name && <p className="text-xs mt-1" style={{ color: '#ef4444' }}>{errors.name}</p>}
                  </div>

                  {/* Company */}
                  <div>
                    <label className="form-label">Company Name</label>
                    <input
                      type="text"
                      value={form.company}
                      onChange={handleChange('company')}
                      placeholder="Your company"
                      className="form-input"
                    />
                  </div>

                  {/* Email + Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="form-label">Email *</label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={handleChange('email')}
                        placeholder="you@company.com"
                        className="form-input"
                        style={{ borderColor: errors.email ? '#ef4444' : undefined }}
                      />
                      {errors.email && <p className="text-xs mt-1" style={{ color: '#ef4444' }}>{errors.email}</p>}
                    </div>
                    <div>
                      <label className="form-label">Phone</label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={handleChange('phone')}
                        placeholder="+91 XXXXXXXXXX"
                        className="form-input"
                      />
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="form-label">Message / Requirements *</label>
                    <textarea
                      rows={5}
                      value={form.message}
                      onChange={handleChange('message')}
                      placeholder="Describe your component requirements — material, tolerance, quantity, deadline..."
                      className="form-input"
                      style={{ resize: 'vertical', borderColor: errors.message ? '#ef4444' : undefined }}
                    />
                    {errors.message && <p className="text-xs mt-1" style={{ color: '#ef4444' }}>{errors.message}</p>}
                  </div>

                  <button type="submit" className="btn-primary justify-center w-full flex items-center gap-2">
                    Send Enquiry <Send size={16} />
                  </button>

                  <p className="text-xs text-center" style={{ color: '#64748b' }}>
                    We respond to all enquiries within 24 business hours.
                  </p>
                </div>
              </form>
            )}
          </AnimatedSection>

        </div>
      </div>
    </section>
  )
}
