import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin, Zap,
  Send, ArrowRight, MessageCircle, FileText, Calendar, HelpCircle
} from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => {
        setSubscribed(false);
        setEmail('');
      }, 3000);
    }
  };

  const quickActions = [
    { 
      icon: MessageCircle, 
      label: 'Live Chat', 
      description: 'Chat with our team',
      action: () => console.log('Open chat'),
      gradient: 'from-blue-600 to-cyan-600',
    },
    { 
      icon: Calendar, 
      label: 'Book Meeting', 
      description: 'Schedule a consultation',
      link: '/contact',
      gradient: 'from-purple-600 to-pink-600',
    },
    { 
      icon: FileText, 
      label: 'Get Quote', 
      description: 'Request pricing',
      link: '/contact',
      gradient: 'from-pink-600 to-red-600',
    },
    { 
      icon: HelpCircle, 
      label: 'Support', 
      description: '24/7 assistance',
      link: '/contact',
      gradient: 'from-green-600 to-emerald-600',
    },
  ];

  const footerLinks = {
    Services: [
      { name: 'POS Systems', path: '/services' },
      { name: 'Bespoke Software', path: '/services' },
      { name: 'System Integration', path: '/services' },
      { name: 'Cloud Solutions', path: '/services' },
      { name: 'Support & Maintenance', path: '/services' },
    ],
    Company: [
      { name: 'About Us', path: '/about' },
      { name: 'Careers', path: '/careers' },
      { name: 'Contact', path: '/contact' },
      { name: 'Our Team', path: '/about' },
      { name: 'Testimonials', path: '/' },
    ],
    Resources: [
      { name: 'Blog', path: '/' },
      { name: 'Case Studies', path: '/' },
      { name: 'Documentation', path: '/' },
      { name: 'FAQ', path: '/contact' },
      { name: 'Download Center', path: '/' },
    ],
    Legal: [
      { name: 'Privacy Policy', path: '/' },
      { name: 'Terms of Service', path: '/' },
      { name: 'Cookie Policy', path: '/' },
      { name: 'Compliance', path: '/' },
      { name: 'Security', path: '/' },
    ],
  };

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook', color: 'hover:bg-blue-600' },
    { icon: Twitter, href: '#', label: 'Twitter', color: 'hover:bg-sky-500' },
    { icon: Linkedin, href: '#', label: 'LinkedIn', color: 'hover:bg-blue-700' },
    { icon: Instagram, href: '#', label: 'Instagram', color: 'hover:bg-pink-600' },
  ];

  const contactInfo = [
    { icon: Phone, text: '+27 11 XXX XXXX', link: 'tel:+27XXXXXXXXX' },
    { icon: Mail, text: 'info@roxtonenterprise.co.za', link: 'mailto:info@roxtonenterprise.co.za' },
    { icon: MapPin, text: '123 Main St, Alberton, 1449, SA', link: '#' },
  ];

  return (
    <footer className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange-600 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-amber-600 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="relative z-10">
        {/* Quick Actions Bar */}
        <div className="border-b border-white/10">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-8"
            >
              <h3 className="text-2xl sm:text-3xl mb-2">How Can We Help You?</h3>
              <p className="text-gray-400">Choose a quick action below to get started</p>
            </motion.div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {quickActions.map((action, index) => (
                <motion.div
                  key={action.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  {action.link ? (
                    <Link to={action.link}>
                      <div className="group bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-white/30 transition-all duration-300 hover:bg-white/10 cursor-pointer h-full">
                        <div className={`w-12 h-12 bg-gradient-to-br ${action.gradient} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                          <action.icon className="w-6 h-6 text-white" />
                        </div>
                        <h4 className="mb-1">{action.label}</h4>
                        <p className="text-sm text-gray-400">{action.description}</p>
                      </div>
                    </Link>
                  ) : (
                    <div 
                      onClick={action.action}
                      className="group bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-white/30 transition-all duration-300 hover:bg-white/10 cursor-pointer h-full"
                    >
                      <div className={`w-12 h-12 bg-gradient-to-br ${action.gradient} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                        <action.icon className="w-6 h-6 text-white" />
                      </div>
                      <h4 className="mb-1">{action.label}</h4>
                      <p className="text-sm text-gray-400">{action.description}</p>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="grid md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">
            {/* Brand & Newsletter - Takes up more space */}
            <div className="lg:col-span-4">
              <motion.div
                className="flex items-center gap-3 mb-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="relative w-12 h-12">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 rounded-xl blur-sm" />
                  <div className="relative w-full h-full bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 rounded-xl flex items-center justify-center">
                    <Zap className="w-6 h-6 text-white" />
                  </div>
                </div>
                <div>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-xl">Roxton</span>
                    <span className="text-xl bg-gradient-to-r from-orange-400 via-amber-400 to-yellow-400 bg-clip-text text-transparent">Enterprise</span>
                  </div>
                </div>
              </motion.div>

              <motion.p
                className="text-sm text-gray-400 mb-6 leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                Empowering businesses with innovative technology solutions. 
                From cutting-edge POS systems to bespoke software development, 
                we transform ideas into digital reality.
              </motion.p>

              {/* Newsletter */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mb-6"
              >
                <h4 className="mb-3 bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent">
                  Subscribe to Our Newsletter
                </h4>
                <p className="text-sm text-gray-400 mb-4">
                  Get the latest updates, insights, and special offers delivered to your inbox.
                </p>
                <form onSubmit={handleSubscribe} className="relative">
                  {subscribed ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="bg-green-600/20 border border-green-600/50 rounded-xl p-4 flex items-center gap-2 text-green-400"
                    >
                      <Send className="w-5 h-5" />
                      <span className="text-sm">Thanks for subscribing!</span>
                    </motion.div>
                  ) : (
                    <div className="flex gap-2">
                      <Input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus:border-blue-500"
                        required
                      />
                      <Button 
                        type="submit"
                        className="bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 shrink-0"
                      >
                        <Send className="w-4 h-4" />
                      </Button>
                    </div>
                  )}
                </form>
              </motion.div>

              {/* Contact Info */}
              <motion.div
                className="space-y-3 mb-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                {contactInfo.map((info) => (
                  <a
                    key={info.text}
                    href={info.link}
                    className="flex items-center gap-3 text-sm text-gray-400 hover:text-white transition-colors group"
                  >
                    <div className="w-8 h-8 bg-white/5 rounded-lg flex items-center justify-center group-hover:bg-white/10 transition-colors">
                      <info.icon className="w-4 h-4 text-orange-400" />
                    </div>
                    {info.text}
                  </a>
                ))}
              </motion.div>

              {/* Social Links */}
              <motion.div
                className="flex gap-3"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className={`w-11 h-11 bg-white/5 backdrop-blur-sm rounded-xl flex items-center justify-center hover:text-white transition-all duration-300 border border-white/10 ${social.color}`}
                    whileHover={{ scale: 1.1, y: -3 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <social.icon className="w-5 h-5" />
                  </motion.a>
                ))}
              </motion.div>
            </div>

            {/* Links Columns */}
            <div className="lg:col-span-8">
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {Object.entries(footerLinks).map(([category, links], categoryIndex) => (
                  <motion.div
                    key={category}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
                  >
                    <h4 className="mb-5 bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent">
                      {category}
                    </h4>
                    <ul className="space-y-3">
                      {links.map((link) => (
                        <li key={link.name}>
                          <Link
                            to={link.path}
                            className="text-sm text-gray-400 hover:text-white transition-all duration-300 inline-flex items-center gap-2 group"
                          >
                            <span className="w-0 h-px bg-gradient-to-r from-orange-400 to-amber-400 group-hover:w-4 transition-all duration-300" />
                            {link.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <motion.div
            className="pt-8 border-t border-white/10"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
              <div className="text-center lg:text-left">
                <p className="text-sm text-gray-400 mb-2">
                  © 2025 Roxton Enterprise. All rights reserved.
                </p>
                <p className="text-xs text-gray-500">
                  Innovative Technology Solutions | Based in Alberton, South Africa
                </p>
              </div>
              
              <div className="flex flex-wrap justify-center gap-6">
                <Link to="/" className="text-sm text-gray-400 hover:text-white transition-colors">
                  Privacy Policy
                </Link>
                <Link to="/" className="text-sm text-gray-400 hover:text-white transition-colors">
                  Terms of Service
                </Link>
                <Link to="/" className="text-sm text-gray-400 hover:text-white transition-colors">
                  Cookie Policy
                </Link>
                <Link to="/" className="text-sm text-gray-400 hover:text-white transition-colors">
                  Sitemap
                </Link>
              </div>

              <Link to="/contact">
                <Button 
                  className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 group"
                >
                  Get Started
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
