import { useState } from 'react';
import { motion } from 'framer-motion';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form Submitted:', formData);
    setSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', message: '' });
    }, 3000);
  };

  return (
    <section id="contact" className="py-20 bg-gray-900 text-white">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold mb-4">Ready to Partner or Buy Direct?</h2>
          <p className="text-xl text-gray-300">Fresh produce • Bulk orders • Training • Investment</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-2xl font-semibold mb-6">Get in Touch</h3>
              <a href="https://wa.me/260974804946" target="_blank" className="block text-green-400 hover:text-green-500 text-lg mb-4">
                💬 WhatsApp: +260 974 804 946
              </a>
              <a href="tel:+260974804946" className="block text-green-400 hover:text-green-500 text-lg">
                📞 Call: +260 974 804 946
              </a>
            </div>

            <div>
              <p className="text-gray-400">Lusaka, Zambia</p>
              <p className="text-gray-400">info@samlife.farm</p>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            {submitted ? (
              <div className="bg-green-600 text-white p-8 rounded-3xl text-center">
                <h3 className="text-2xl font-bold mb-2">Thank You! 🌱</h3>
                <p>Your message has been received. We'll get back to you soon.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-6 py-4 rounded-2xl bg-gray-800 border border-gray-700 focus:border-green-500 outline-none"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-6 py-4 rounded-2xl bg-gray-800 border border-gray-700 focus:border-green-500 outline-none"
                  />
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-6 py-4 rounded-2xl bg-gray-800 border border-gray-700 focus:border-green-500 outline-none"
                  />
                </div>
                <textarea
                  name="message"
                  placeholder="Tell us how we can help you..."
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="w-full px-6 py-4 rounded-3xl bg-gray-800 border border-gray-700 focus:border-green-500 outline-none resize-none"
                />
                <button
                  type="submit"
                  className="w-full bg-green-600 hover:bg-green-500 py-5 rounded-2xl text-lg font-semibold transition transform hover:scale-105 active:scale-95"
                >
                  Send Message
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}