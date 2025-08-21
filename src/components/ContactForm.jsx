import React, { useState } from 'react';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    
    if (!formData.company.trim()) {
      newErrors.company = 'Company name is required';
    }
    
    if (formData.message && formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }
    
    return newErrors;
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    // Clear error for this field when user starts typing
    if (errors[e.target.name]) {
      setErrors({
        ...errors,
        [e.target.name]: ''
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      console.log('Form submitted:', formData);
      alert('Thank you for your interest! We will contact you within 24 hours.');
      setFormData({
        name: '',
        email: '',
        company: '',
        message: ''
      });
      setErrors({});
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <section id="contact" className="py-32 bg-white">
      <div className="container mx-auto px-8 md:px-12 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            {/* Left side - Content */}
            <div>
              <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                Let's Talk
              </h2>
              <p className="text-xl text-gray-600 mb-12 leading-relaxed">
                Transform your recruitment process with AI-powered matching. Get started with a personalized demo tailored to your agency's needs.
              </p>

              <div className="space-y-6">
                <div>
                  <p className="text-sm text-gray-500 uppercase tracking-wide mb-2">Email</p>
                  <p className="text-xl text-gray-900">hello@talentai.com</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 uppercase tracking-wide mb-2">Phone</p>
                  <p className="text-xl text-gray-900">+1 (555) 123-4567</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 uppercase tracking-wide mb-2">Office</p>
                  <p className="text-xl text-gray-900">San Francisco, CA 94105</p>
                </div>
              </div>
            </div>

            {/* Right side - Form */}
            <div>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full px-0 py-4 border-0 border-b-2 ${errors.name ? 'border-red-500' : 'border-gray-300'} focus:border-blue-600 focus:outline-none text-lg transition-colors bg-transparent`}
                    placeholder="Your name"
                  />
                  {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                </div>
                
                <div>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full px-0 py-4 border-0 border-b-2 ${errors.email ? 'border-red-500' : 'border-gray-300'} focus:border-blue-600 focus:outline-none text-lg transition-colors bg-transparent`}
                    placeholder="Email address"
                  />
                  {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                </div>

                <div>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className={`w-full px-0 py-4 border-0 border-b-2 ${errors.company ? 'border-red-500' : 'border-gray-300'} focus:border-blue-600 focus:outline-none text-lg transition-colors bg-transparent`}
                    placeholder="Company name"
                  />
                  {errors.company && <p className="text-red-500 text-sm mt-1">{errors.company}</p>}
                </div>

                <div>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="4"
                    className={`w-full px-0 py-4 border-0 border-b-2 ${errors.message ? 'border-red-500' : 'border-gray-300'} focus:border-blue-600 focus:outline-none text-lg transition-colors resize-none bg-transparent`}
                    placeholder="How can we help you? (optional)"
                  ></textarea>
                  {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message}</p>}
                </div>

                <div className="pt-8">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`bg-gray-900 text-white px-12 py-5 rounded-2xl text-lg font-medium transition-all ${
                      isSubmitting 
                        ? 'opacity-50 cursor-not-allowed' 
                        : 'hover:bg-gray-800 hover:shadow-lg'
                    }`}
                  >
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </button>
                </div>

                <p className="text-sm text-gray-500 pt-4">
                  We'll get back to you within 24 hours.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;