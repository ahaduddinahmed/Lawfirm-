import { useState, ChangeEvent, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Phone, Mail, Clock, Shield, Scale, Send, CheckCircle2, Calendar } from 'lucide-react';
import { ConsultationRequest } from '../types';

export default function ContactSection() {
  // Form submission state
  const [formData, setFormData] = useState<ConsultationRequest>({
    fullName: '',
    email: '',
    phone: '',
    practiceArea: 'General Counsel',
    message: '',
    preferredDate: '',
    preferredTime: 'morning'
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState<{
    success: boolean;
    referenceId: string;
    clientName: string;
    appointedDate: string;
    appointedTime: string;
  } | null>(null);

  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!formData.fullName.trim()) errors.fullName = 'Full Name is required';
    if (!formData.email.trim()) {
      errors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Please provide a valid email';
    }
    if (!formData.phone.trim()) errors.phone = 'Phone number is required';
    if (!formData.preferredDate) errors.preferredDate = 'Please select a preferred date';
    if (!formData.message.trim()) errors.message = 'Please write a brief description of your inquiry';

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    // Simulate safe server request
    setTimeout(() => {
      const randomRef = 'REF-' + Math.floor(100000 + Math.random() * 900000);
      setSubmittedData({
        success: true,
        referenceId: randomRef,
        clientName: formData.fullName,
        appointedDate: formData.preferredDate,
        appointedTime: formData.preferredTime === 'morning' ? '9:30 AM' : formData.preferredTime === 'afternoon' ? '2:00 PM' : '4:30 PM'
      });
      setIsSubmitting(false);
      // Reset form
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        practiceArea: 'General Counsel',
        message: '',
        preferredDate: '',
        preferredTime: 'morning'
      });
    }, 1800);
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-neutral-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="mb-14 sm:mb-18 text-center max-w-2xl mx-auto">
          <span className="block font-mono text-xs text-gold-600 font-semibold uppercase tracking-widest mb-1">
            GET ANSWERS
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-navy-900 leading-tight">
            Contact Us & Booking
          </h2>
          <div className="h-1 w-16 bg-gold-400 rounded mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left Column: Traditional Details from mockup */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 space-y-10"
          >
            {/* Reach out detail blocks */}
            <div className="space-y-6">
              <h3 className="font-serif text-xl sm:text-2xl font-semibold text-navy-900">
                Suddy's Law Associates
              </h3>
              
              <div className="space-y-4">
                {/* Address Item */}
                <div className="flex gap-4 items-start">
                  <div className="p-2.5 rounded-full bg-gold-100 text-gold-700 mt-1">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-mono font-bold tracking-widest text-gray-400 uppercase">Headquarters</h4>
                    <p className="font-sans text-sm sm:text-base text-gray-700 leading-relaxed mt-1">
                      2458 Oakwood Drive, Dallas, TX 75201, USA
                    </p>
                  </div>
                </div>

                {/* Phone Item */}
                <div className="flex gap-4 items-start">
                  <div className="p-2.5 rounded-full bg-gold-100 text-gold-700 mt-1">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-mono font-bold tracking-widest text-gray-400 uppercase">Phone Call Direct</h4>
                    <p className="font-mono text-sm sm:text-base text-gray-700 leading-relaxed mt-1 font-semibold">
                      +1 (407) 555-7319
                    </p>
                  </div>
                </div>

                {/* Email Item */}
                <div className="flex gap-4 items-start">
                  <div className="p-2.5 rounded-full bg-gold-100 text-gold-700 mt-1">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-mono font-bold tracking-widest text-gray-400 uppercase">Email Inbox</h4>
                    <p className="font-sans text-sm sm:text-base text-gray-700 leading-relaxed mt-1 break-all">
                      suddys@lawassociates.com
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Office Hours block from mockup */}
            <div className="p-6 bg-white rounded shadow-sm border-l-4 border-gold-400 space-y-4">
              <div className="flex items-center gap-2 text-navy-950 font-serif font-semibold text-lg">
                <Clock className="h-5 w-5 text-gold-600" />
                <h4>Office Hours</h4>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm font-sans text-gray-600">
                <li className="flex justify-between border-b border-gray-100 pb-1.5">
                  <span className="font-medium text-navy-900">Monday to Friday</span>
                  <span className="font-semibold text-navy-950">9:00 am to 6:00 pm</span>
                </li>
                <li className="flex justify-between border-b border-gray-100 pb-1.5">
                  <span className="font-medium text-navy-900">Saturday</span>
                  <span className="font-semibold text-navy-950">9:00 am to 12 noon</span>
                </li>
                <li className="flex justify-between text-red-700">
                  <span className="font-medium">Closed on Sundays</span>
                  <span className="font-semibold uppercase tracking-widest">Closed</span>
                </li>
              </ul>
            </div>

            {/* Follow us online section */}
            <div className="space-y-4 pt-2">
              <h4 className="font-serif text-sm font-semibold text-navy-950 uppercase tracking-wider">Follow us online</h4>
              
              {/* Custom social and accessibility tags */}
              <div className="flex items-center gap-4">
                <button 
                  className="h-10 w-10 flex items-center justify-center rounded-full bg-gold-100 text-gold-700 hover:bg-gold-200 transition-colors cursor-pointer"
                  aria-label="Facebook Profile"
                >
                  <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                    <path d="M9 8H7v3h2v9h4v-9h3.6l.4-3H13V6c0-.5.5-1 1-1h3V2h-4c-2.5 0-5 1.5-5 4v2z"/>
                  </svg>
                </button>
                <button 
                  className="h-10 w-10 flex items-center justify-center rounded-full bg-gold-100 text-gold-700 hover:bg-gold-200 transition-colors cursor-pointer"
                  aria-label="WhatsApp Profile"
                >
                  <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.057 5.384 5.438.003 12.045.003c3.21.001 6.228 1.248 8.495 3.517 2.268 2.269 3.513 5.29 3.511 8.5C24.048 18.63 18.66 24 12.053 24c-2.015-.001-3.992-.507-5.747-1.464L0 24zm6.59-4.846c1.6.95 3.197 1.451 4.793 1.453 5.4.001 9.793-4.378 9.795-9.76 0-2.61-1.015-5.06-2.859-6.9a9.712 9.712 0 00-6.935-2.853c-5.4 0-9.796 4.38-9.798 9.763 0 1.9.497 3.753 1.442 5.374L1.72 22.28l4.927-1.311z"/>
                  </svg>
                </button>
              </div>

              <p className="font-sans text-xs text-gray-500 leading-relaxed pr-2">
                This is an accessible workplace. Persons with disabilities are welcome to apply.
              </p>

              {/* Bottom logo row in side panel */}
              <div className="flex items-center gap-2 pt-4 border-t border-gray-200">
                <Scale className="h-5 w-5 text-gold-500" />
                <span className="font-serif text-[11px] font-bold tracking-widest text-navy-950 uppercase">
                  SUDDY'S LAW ASSOCIATES
                </span>
              </div>
            </div>

          </motion.div>

          {/* Right Column: Interaction Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div className="bg-white rounded-lg shadow-xl border border-gray-100 p-6 sm:p-10 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-[5px] bg-gradient-to-r from-gold-400 via-gold-300 to-gold-500" />
              
              <AnimatePresence mode="wait">
                {!submittedData ? (
                  <motion.form
                    key="form"
                    onSubmit={handleFormSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-6"
                    noValidate
                  >
                    <div className="space-y-2 mb-4">
                      <h4 className="font-serif text-lg sm:text-xl font-semibold text-navy-900">
                        Schedule an Appointment
                      </h4>
                      <p className="text-xs text-gray-500 leading-normal">
                        Submit details for a zero-cost initial consult, in-person or via secure teleconferencing.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Name input */}
                      <div className="space-y-1">
                        <label className="block text-xs font-bold tracking-wider uppercase text-navy-900" htmlFor="fn">
                          Full Name
                        </label>
                        <input
                          id="fn"
                          type="text"
                          name="fullName"
                          value={formData.fullName}
                          onChange={handleInputChange}
                          placeholder="Your full legal name"
                          className={`w-full px-4 py-3 rounded text-sm bg-neutral-50 border transition-colors outline-none focus:bg-white focus:ring-1 focus:ring-gold-400 ${
                            formErrors.fullName ? 'border-red-500' : 'border-neutral-200'
                          }`}
                        />
                        {formErrors.fullName && (
                          <span className="block text-[11px] text-red-500 font-medium">
                            {formErrors.fullName}
                          </span>
                        )}
                      </div>

                      {/* Email input */}
                      <div className="space-y-1">
                        <label className="block text-xs font-bold tracking-wider uppercase text-navy-900" htmlFor="em">
                          Email Address
                        </label>
                        <input
                          id="em"
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="name@company.com"
                          className={`w-full px-4 py-3 rounded text-sm bg-neutral-50 border transition-colors outline-none focus:bg-white focus:ring-1 focus:ring-gold-400 ${
                            formErrors.email ? 'border-red-500' : 'border-neutral-200'
                          }`}
                        />
                        {formErrors.email && (
                          <span className="block text-[11px] text-red-500 font-medium">
                            {formErrors.email}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Phone input */}
                      <div className="space-y-1">
                        <label className="block text-xs font-bold tracking-wider uppercase text-navy-900" htmlFor="ph">
                          Phone Number
                        </label>
                        <input
                          id="ph"
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="+1 (555) 000-0000"
                          className={`w-full px-4 py-3 rounded text-sm bg-neutral-50 border transition-colors outline-none focus:bg-white focus:ring-1 focus:ring-gold-400 ${
                            formErrors.phone ? 'border-red-500' : 'border-neutral-200'
                          }`}
                        />
                        {formErrors.phone && (
                          <span className="block text-[11px] text-red-500 font-medium">
                            {formErrors.phone}
                          </span>
                        )}
                      </div>

                      {/* Practice Select input */}
                      <div className="space-y-1">
                        <label className="block text-xs font-bold tracking-wider uppercase text-navy-900" htmlFor="prc">
                          Practice Area Focus
                        </label>
                        <select
                          id="prc"
                          name="practiceArea"
                          value={formData.practiceArea}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 rounded text-sm bg-neutral-50 border border-neutral-200 transition-colors outline-none focus:bg-white focus:ring-1 focus:ring-gold-400"
                        >
                          <option value="General Counsel">General Counsel</option>
                          <option value="Civil Litigation">Civil Litigation</option>
                          <option value="Dispute Resolution">Dispute Resolution</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Date input */}
                      <div className="space-y-1">
                        <label className="block text-xs font-bold tracking-wider uppercase text-navy-900 flex items-center gap-1.5" htmlFor="pd">
                          <Calendar className="h-3.5 w-3.5 text-gold-600" />
                          Preferred Date
                        </label>
                        <input
                          id="pd"
                          type="date"
                          name="preferredDate"
                          value={formData.preferredDate}
                          onChange={handleInputChange}
                          className={`w-full px-4 py-3 rounded text-sm bg-neutral-50 border transition-colors outline-none focus:bg-white focus:ring-1 focus:ring-gold-400 ${
                            formErrors.preferredDate ? 'border-red-500' : 'border-neutral-200'
                          }`}
                        />
                        {formErrors.preferredDate && (
                          <span className="block text-[11px] text-red-500 font-medium">
                            {formErrors.preferredDate}
                          </span>
                        )}
                      </div>

                      {/* Time segment */}
                      <div className="space-y-1">
                        <label className="block text-xs font-bold tracking-wider uppercase text-navy-900">
                          Preferred Time Window
                        </label>
                        <div className="grid grid-cols-3 gap-2">
                          {['morning', 'afternoon', 'evening'].map((time) => (
                            <button
                              key={time}
                              type="button"
                              onClick={() => setFormData(p => ({ ...p, preferredTime: time as any }))}
                              className={`py-3 rounded text-xs font-semibold uppercase tracking-wider border transition-all ${
                                formData.preferredTime === time
                                  ? 'bg-gold-500 text-navy-950 border-gold-500'
                                  : 'bg-neutral-50 border-neutral-200 text-gray-500 hover:bg-neutral-100'
                              }`}
                            >
                              {time}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Inquiry messages */}
                    <div className="space-y-1">
                      <label className="block text-xs font-bold tracking-wider uppercase text-navy-900" htmlFor="msg">
                        Brief Inquiry Description
                      </label>
                      <textarea
                        id="msg"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        rows={4}
                        placeholder="Please brief details about your civil matter, dispute, or general advisory requirements..."
                        className={`w-full px-4 py-3 rounded text-sm bg-neutral-50 border transition-colors outline-none focus:bg-white focus:ring-1 focus:ring-gold-400 ${
                          formErrors.message ? 'border-red-500' : 'border-neutral-200'
                        }`}
                      />
                      {formErrors.message && (
                        <span className="block text-[11px] text-red-500 font-medium">
                          {formErrors.message}
                        </span>
                      )}
                    </div>

                    {/* Disclaimer row */}
                    <p className="text-[10px] text-gray-400 leading-normal flex gap-2 items-start bg-neutral-50 p-3 rounded border border-neutral-100">
                      <Shield className="h-4 w-4 text-gold-500 flex-shrink-0 mt-0.5" />
                      <span>
                        Safe submission guaranteed. Your information is protected under attorney-client privilege regulations. Transmission does not constitute solid representation until a contract is signed.
                      </span>
                    </p>

                    {/* Submit action */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-navy-900 to-navy-800 text-gold-200 text-xs font-bold tracking-widest py-4 rounded hover:from-navy-950 hover:to-navy-900 transition-all shadow-md group disabled:opacity-80"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="h-4 w-4 border-2 border-gold-300 border-t-transparent rounded-full animate-spin" />
                          <span>PROCESSING REQUEST...</span>
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4 text-gold-400 group-hover:translate-x-0.5 transition-transform" />
                          <span>REQUEST BOOKING</span>
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  // Nice Success confirmation feedback block
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-center py-10 space-y-6"
                  >
                    <div className="mx-auto h-16 w-16 bg-gold-100 rounded-full flex items-center justify-center text-gold-600 shadow-inner">
                      <CheckCircle2 className="h-10 w-10" />
                    </div>

                    <div className="space-y-2">
                      <span className="text-xs font-mono font-bold tracking-widest text-gold-600 uppercase">
                        Reservation Request Sent
                      </span>
                      <h3 className="font-serif text-2xl font-semibold text-navy-900">
                        Thank You, {submittedData.clientName}
                      </h3>
                      <p className="text-sm text-gray-500 max-w-md mx-auto leading-relaxed">
                        An attorney will review your brief case files and call you within 2 working hours to confirm your schedule.
                      </p>
                    </div>

                    <div className="max-w-sm mx-auto p-5 bg-neutral-50 rounded-lg border border-neutral-100 text-left space-y-3 shadow-inner">
                      <h4 className="text-xs font-bold font-serif text-navy-950 border-b border-neutral-200 pb-2">
                        Summary Details:
                      </h4>
                      <div className="font-mono text-xs text-gray-600 space-y-1.5 leading-snug">
                        <p className="flex justify-between">
                          <span>Reference ID:</span>
                          <span className="font-bold text-navy-950">{submittedData.referenceId}</span>
                        </p>
                        <p className="flex justify-between">
                          <span>Assigned Date:</span>
                          <span className="font-bold text-navy-950">{submittedData.appointedDate}</span>
                        </p>
                        <p className="flex justify-between">
                          <span>Window Slot:</span>
                          <span className="font-bold text-navy-950">{submittedData.appointedTime}</span>
                        </p>
                      </div>
                    </div>

                    <div className="pt-4">
                      <button
                        onClick={() => setSubmittedData(null)}
                        className="text-xs font-bold tracking-widest text-gold-600 hover:text-gold-700 underline focus:outline-none"
                      >
                        Book another appointment
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
