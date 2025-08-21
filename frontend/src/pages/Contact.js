import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import VideoBackground from '../components/VideoBackground';
import ParticleBackground from '../components/ParticleBackground';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitMessage('Thank you for your message! We\'ll get back to you soon. 🌱');
      setFormData({ name: '', email: '', subject: '', message: '' });
      
      setTimeout(() => {
        setSubmitMessage('');
      }, 5000);
    }, 2000);
  };

  const contactInfo = [
    {
      icon: '📧',
      title: 'Email Us',
      info: 'hello@ecomiles.com',
      description: 'Send us an email anytime'
    },
    {
      icon: '📱',
      title: 'Call Us',
      info: '+1 (555) 123-4567',
      description: 'Mon-Fri, 9AM-6PM EST'
    },
    {
      icon: '📍',
      title: 'Visit Us',
      info: '123 Green Street, Eco City',
      description: 'Our sustainable office'
    },
    {
      icon: '💬',
      title: 'Live Chat',
      info: 'Available 24/7',
      description: 'Instant support online'
    }
  ];

  const socialLinks = [
    { icon: '🐦', name: 'Twitter', handle: '@EcoMiles' },
    { icon: '📘', name: 'Facebook', handle: '/EcoMilesApp' },
    { icon: '📷', name: 'Instagram', handle: '@EcoMilesOfficial' },
    { icon: '💼', name: 'LinkedIn', handle: '/company/ecomiles' }
  ];

  return (
    <div className="relative min-h-screen overflow-hidden">
      <VideoBackground />
      <ParticleBackground />
      


      {/* Navigation */}
      <nav className="glass-navbar sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <Link to="/" className="text-2xl font-bold text-emerald-300 holographic-text">🌱 EcoMiles</Link>
            <div className="flex space-x-6">
              <Link to="/" className="text-emerald-100 hover:text-emerald-300 transition-colors">Home</Link>
              <Link to="/about" className="text-emerald-100 hover:text-emerald-300 transition-colors">About</Link>
              <Link to="/features" className="text-emerald-100 hover:text-emerald-300 transition-colors">Features</Link>
              <Link to="/gallery" className="text-emerald-100 hover:text-emerald-300 transition-colors">Gallery</Link>
              <Link to="/login" className="neon-button px-4 py-2 rounded-full transition-all">Sign In</Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-6 py-16 relative z-20">
        {/* Hero Section */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h1 className="text-5xl font-bold text-white mb-6 holographic-text">💬 Get In Touch</h1>
          <p className="text-xl text-emerald-100 max-w-3xl mx-auto">
            Have questions, suggestions, or want to join our mission? We'd love to hear from you!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Contact Form */}
          <div className="glass-card p-8 rounded-2xl animate-slide-in-left">
            <h2 className="text-2xl font-bold text-white mb-6">📝 Send us a Message</h2>
            
            {submitMessage && (
              <div className="mb-6 p-4 bg-emerald-500/20 border border-emerald-400 rounded-lg text-emerald-100 animate-fade-in-up">
                {submitMessage}
              </div>
            )}
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-emerald-100 mb-2">Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-white/10 border border-emerald-400/30 rounded-lg text-white placeholder-emerald-200 focus:outline-none focus:border-emerald-400 transition-colors"
                  placeholder="Your full name"
                />
              </div>
              
              <div>
                <label className="block text-emerald-100 mb-2">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-white/10 border border-emerald-400/30 rounded-lg text-white placeholder-emerald-200 focus:outline-none focus:border-emerald-400 transition-colors"
                  placeholder="your.email@example.com"
                />
              </div>
              
              <div>
                <label className="block text-emerald-100 mb-2">Subject</label>
                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-white/10 border border-emerald-400/30 rounded-lg text-white focus:outline-none focus:border-emerald-400 transition-colors"
                >
                  <option value="">Select a subject</option>
                  <option value="general">General Inquiry</option>
                  <option value="support">Technical Support</option>
                  <option value="partnership">Partnership</option>
                  <option value="feedback">Feedback</option>
                  <option value="bug">Bug Report</option>
                </select>
              </div>
              
              <div>
                <label className="block text-emerald-100 mb-2">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows="5"
                  className="w-full px-4 py-3 bg-white/10 border border-emerald-400/30 rounded-lg text-white placeholder-emerald-200 focus:outline-none focus:border-emerald-400 transition-colors resize-none"
                  placeholder="Tell us how we can help you..."
                ></textarea>
              </div>
              
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full neon-button py-3 rounded-lg font-semibold transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? '🌱 Sending...' : '🚀 Send Message'}
              </button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="space-y-8 animate-slide-in-right">
            <div className="glass-card p-8 rounded-2xl">
              <h2 className="text-2xl font-bold text-white mb-6 holographic-text">📞 Contact Information</h2>
              <div className="space-y-6">
                {contactInfo.map((contact, index) => (
                  <div key={index} className="flex items-start space-x-4 hover-lift">
                    <div className="text-3xl animate-bounce-slow">{contact.icon}</div>
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-1">{contact.title}</h3>
                      <p className="text-emerald-300 font-medium">{contact.info}</p>
                      <p className="text-emerald-100 text-sm">{contact.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card p-8 rounded-2xl">
              <h2 className="text-2xl font-bold text-white mb-6 holographic-text">🌐 Follow Us</h2>
              <div className="grid grid-cols-2 gap-4">
                {socialLinks.map((social, index) => (
                  <div key={index} className="flex items-center space-x-3 p-3 bg-white/10 rounded-lg hover-lift cursor-pointer">
                    <span className="text-2xl">{social.icon}</span>
                    <div>
                      <p className="text-white font-medium">{social.name}</p>
                      <p className="text-emerald-300 text-sm">{social.handle}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="neon-card p-12 rounded-2xl mb-16 animate-fade-in-up">
          <h2 className="text-3xl font-bold text-white mb-8 text-center holographic-text">❓ Frequently Asked Questions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-white mb-2">How does the Green Score system work?</h3>
                <p className="text-emerald-100">You earn points based on the sustainability of your transport choice. Walking gets the highest points, followed by cycling, public transit, and electric vehicles.</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-2">Is the app free to use?</h3>
                <p className="text-emerald-100">Yes! EcoMiles is completely free. We believe sustainable transportation should be accessible to everyone.</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-2">How accurate is the CO₂ calculation?</h3>
                <p className="text-emerald-100">Our calculations are based on EPA standards and real-world data. We continuously update our algorithms for maximum accuracy.</p>
              </div>
            </div>
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-white mb-2">Can I use the app offline?</h3>
                <p className="text-emerald-100">Yes, you can log trips offline and they'll sync when you're back online. Some features like AQI data require internet connection.</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-2">How do I join community challenges?</h3>
                <p className="text-emerald-100">Community challenges appear in your dashboard. Simply opt-in to participate and compete with other eco-conscious users!</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-2">Is my data secure?</h3>
                <p className="text-emerald-100">Absolutely. We use industry-standard encryption and never share your personal data without your explicit consent.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Office Hours */}
        <div className="glass-card p-8 rounded-2xl mb-16 text-center animate-slide-in-left">
          <h2 className="text-2xl font-bold text-white mb-6 holographic-text">🕒 Office Hours</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h3 className="text-lg font-semibold text-emerald-300 mb-2">Support Team</h3>
              <p className="text-emerald-100">Monday - Friday</p>
              <p className="text-white font-medium">9:00 AM - 6:00 PM EST</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-emerald-300 mb-2">Development Team</h3>
              <p className="text-emerald-100">Monday - Friday</p>
              <p className="text-white font-medium">10:00 AM - 7:00 PM EST</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-emerald-300 mb-2">Emergency Support</h3>
              <p className="text-emerald-100">24/7 Available</p>
              <p className="text-white font-medium">Critical issues only</p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center animate-fade-in-up">
          <h2 className="text-3xl font-bold text-white mb-6 holographic-text">🚀 Ready to Start Your Journey?</h2>
          <p className="text-xl text-emerald-100 mb-8 max-w-2xl mx-auto">
            Join thousands of users making a positive impact on the environment every day.
          </p>
          <div className="flex justify-center space-x-4">
            <Link to="/signup" className="neon-button px-8 py-4 rounded-full font-semibold text-lg transition-all transform hover:scale-105">
              🌱 Get Started Free
            </Link>
            <Link to="/features" className="glass-button px-8 py-4 rounded-full font-semibold text-lg transition-all">
              ✨ Explore Features
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;