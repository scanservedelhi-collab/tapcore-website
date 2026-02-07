import { useState } from 'react';
import { X } from 'lucide-react';

interface ContactFormModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ContactFormModal({ isOpen, onClose }: ContactFormModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.message) {
      setSubmitStatus('error');
      return;
    }

    setIsSubmitting(true);
    
    try {
      // Here you would typically send the form data to your backend
      console.log('Form submitted:', formData);
      setSubmitStatus('success');
      setFormData({ name: '', email: '', message: '' });
      
      // Close modal after 2 seconds
      setTimeout(() => {
        onClose();
        setSubmitStatus('idle');
      }, 2000);
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center p-3 sm:p-4"
      style={{ background: 'rgba(0, 0, 0, 0.7)' }}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[90vw] sm:max-w-[500px] rounded-lg p-4 sm:p-8 md:p-10 overflow-hidden max-h-[90vh] overflow-y-auto"
        style={{
          background: 'linear-gradient(135deg, rgba(10, 22, 40, 0.98) 0%, rgba(5, 16, 32, 0.98) 100%)',
          border: '1px solid rgba(0, 212, 255, 0.2)',
          boxShadow: '0 25px 50px rgba(0, 150, 255, 0.15)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 transition-colors hover:text-cyan-400"
          style={{ color: 'rgba(255, 255, 255, 0.6)' }}
        >
          <X className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>

        {/* Title */}
        <h3
          className="font-display text-2xl sm:text-3xl font-black uppercase tracking-tight mb-2"
          style={{ color: 'rgba(255, 255, 255, 0.95)' }}
        >
          Start a project
        </h3>
        <p
          className="mb-6 sm:mb-8 text-xs sm:text-sm"
          style={{ color: 'rgba(255, 255, 255, 0.5)' }}
        >
          Tell us what you're building. We'll respond within 24 hours.
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
          {/* Name Field */}
          <div>
            <label
              htmlFor="name"
              className="block text-xs sm:text-sm font-medium mb-2"
              style={{ color: 'rgba(255, 255, 255, 0.8)' }}
            >
              Name <span style={{ color: '#00d4ff' }}>*</span>
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your name"
              className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg bg-transparent border text-white placeholder-gray-500 focus:outline-none focus:ring-2 transition-all text-sm"
              style={{
                borderColor: 'rgba(0, 212, 255, 0.2)',
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = '#00d4ff';
                e.currentTarget.style.boxShadow = '0 0 0 2px rgba(0, 212, 255, 0.1)';
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = 'rgba(0, 212, 255, 0.2)';
                e.currentTarget.style.boxShadow = 'none';
              }}
              required
            />
          </div>

          {/* Email Field */}
          <div>
            <label
              htmlFor="email"
              className="block text-xs sm:text-sm font-medium mb-2"
              style={{ color: 'rgba(255, 255, 255, 0.8)' }}
            >
              Email <span style={{ color: '#00d4ff' }}>*</span>
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="your@email.com"
              className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg bg-transparent border text-white placeholder-gray-500 focus:outline-none focus:ring-2 transition-all text-sm"
              style={{
                borderColor: 'rgba(0, 212, 255, 0.2)',
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = '#00d4ff';
                e.currentTarget.style.boxShadow = '0 0 0 2px rgba(0, 212, 255, 0.1)';
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = 'rgba(0, 212, 255, 0.2)';
                e.currentTarget.style.boxShadow = 'none';
              }}
              required
            />
          </div>

          {/* Message Field */}
          <div>
            <label
              htmlFor="message"
              className="block text-xs sm:text-sm font-medium mb-2"
              style={{ color: 'rgba(255, 255, 255, 0.8)' }}
            >
              Tell us what we can offer <span style={{ color: '#00d4ff' }}>*</span>
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Describe your project..."
              rows={4}
              className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg bg-transparent border text-white placeholder-gray-500 focus:outline-none focus:ring-2 transition-all resize-none text-sm"
              style={{
                borderColor: 'rgba(0, 212, 255, 0.2)',
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = '#00d4ff';
                e.currentTarget.style.boxShadow = '0 0 0 2px rgba(0, 212, 255, 0.1)';
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = 'rgba(0, 212, 255, 0.2)';
                e.currentTarget.style.boxShadow = 'none';
              }}
              required
            />
          </div>

          {/* Status Messages */}
          {submitStatus === 'error' && (
            <div
              className="p-2 sm:p-3 rounded-lg text-xs sm:text-sm"
              style={{ background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444' }}
            >
              Please fill in all fields before submitting.
            </div>
          )}

          {submitStatus === 'success' && (
            <div
              className="p-2 sm:p-3 rounded-lg text-xs sm:text-sm"
              style={{ background: 'rgba(34, 197, 94, 0.1)', color: '#22c55e' }}
            >
              Thank you! We'll be in touch soon.
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting || submitStatus === 'success'}
            className="w-full py-2 sm:py-3 px-4 sm:px-6 rounded-lg font-medium transition-all duration-300 disabled:opacity-50 text-sm sm:text-base"
            style={{
              background: 'linear-gradient(135deg, #00d4ff 0%, #0096ff 50%, #0066cc 100%)',
              boxShadow: '0 8px 20px rgba(0, 150, 255, 0.3)',
              color: 'white',
            }}
            onMouseEnter={(e) => {
              if (!isSubmitting && submitStatus !== 'success') {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 12px 30px rgba(0, 150, 255, 0.4)';
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 8px 20px rgba(0, 150, 255, 0.3)';
            }}
          >
            {isSubmitting ? 'Sending...' : submitStatus === 'success' ? 'Message sent!' : 'Send'}
          </button>
        </form>
      </div>
    </div>
  );
}
