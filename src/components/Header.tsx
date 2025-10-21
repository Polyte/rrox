import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Zap, Search, ChevronDown, Code, CreditCard, Wrench, Cloud, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from './ui/button';
import { Input } from './ui/input';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showServicesMenu, setShowServicesMenu] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setShowServicesMenu(false);
  }, [location]);

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services', hasDropdown: true },
    { name: 'About', path: '/about' },
    { name: 'Careers', path: '/careers' },
    { name: 'Contact', path: '/contact' },
  ];

  const servicesItems = [
    {
      icon: CreditCard,
      title: 'POS Systems',
      description: 'Advanced point-of-sale solutions',
      color: 'from-blue-600 to-cyan-600',
    },
    {
      icon: Code,
      title: 'Bespoke Software',
      description: 'Custom application development',
      color: 'from-purple-600 to-pink-600',
    },
    {
      icon: Wrench,
      title: 'System Integration',
      description: 'Seamless platform integration',
      color: 'from-green-600 to-emerald-600',
    },
    {
      icon: Cloud,
      title: 'Cloud Solutions',
      description: 'Scalable cloud infrastructure',
      color: 'from-orange-600 to-red-600',
    },
  ];

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled 
            ? 'bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border-b border-border shadow-2xl' 
            : 'bg-white/80 dark:bg-slate-900/80 backdrop-blur-md'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, type: 'spring' }}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group relative z-50">
              <motion.div
                className="relative w-14 h-14"
                whileHover={{ scale: 1.05 }}
                transition={{ type: 'spring', stiffness: 400 }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-orange-600 via-amber-600 to-yellow-600 rounded-2xl blur-md opacity-75 group-hover:opacity-100 transition-opacity animate-gradient" />
                <div className="relative w-full h-full bg-gradient-to-br from-orange-600 via-amber-600 to-yellow-600 rounded-2xl flex items-center justify-center shadow-xl animate-gradient">
                  <Zap className="w-7 h-7 text-white" />
                </div>
              </motion.div>
              <div className="hidden sm:block">
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl tracking-tight">Roxton</span>
                  <span className="text-2xl tracking-tight bg-gradient-to-r from-orange-600 via-amber-600 to-yellow-600 bg-clip-text text-transparent animate-gradient">
                    Enterprise
                  </span>
                </div>
                <motion.div
                  className="text-xs text-muted-foreground tracking-wide"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  Innovation & Technology
                </motion.div>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-2">
              {navItems.map((item, index) => {
                const isActive = location.pathname === item.path;
                
                if (item.hasDropdown) {
                  return (
                    <div
                      key={item.name}
                      className="relative"
                      onMouseEnter={() => setShowServicesMenu(true)}
                      onMouseLeave={() => setShowServicesMenu(false)}
                    >
                      <motion.button
                        className={`relative px-5 py-3 rounded-xl transition-all duration-300 flex items-center gap-2 ${
                          isActive 
                            ? 'text-foreground bg-gradient-to-r from-orange-600/10 via-amber-600/10 to-yellow-600/10' 
                            : 'text-foreground/70 hover:text-foreground hover:bg-accent'
                        }`}
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 + 0.3 }}
                      >
                        {item.name}
                        <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${showServicesMenu ? 'rotate-180' : ''}`} />
                      </motion.button>
                    </div>
                  );
                }
                
                return (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 + 0.3 }}
                  >
                    <Link
                      to={item.path}
                      className={`relative px-5 py-3 rounded-xl transition-all duration-300 block ${
                        isActive 
                          ? 'text-foreground bg-gradient-to-r from-orange-600/10 via-amber-600/10 to-yellow-600/10' 
                          : 'text-foreground/70 hover:text-foreground hover:bg-accent'
                      }`}
                    >
                      {item.name}
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            {/* Right Actions */}
            <div className="hidden lg:flex items-center gap-3">
              {/* Search Button */}
              <motion.button
                onClick={() => setShowSearch(!showSearch)}
                className="w-11 h-11 rounded-xl bg-accent hover:bg-accent/80 flex items-center justify-center transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 }}
              >
                <Search className="w-5 h-5" />
              </motion.button>

              {/* CTA Button */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 }}
              >
                <Link to="/contact">
                  <Button className="relative overflow-hidden group bg-gradient-to-r from-orange-600 via-amber-600 to-yellow-600 hover:shadow-xl hover:shadow-orange-500/50 transition-all duration-300 px-6">
                    <span className="relative z-10 flex items-center gap-2">
                      Get Started
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-yellow-600 via-amber-600 to-orange-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-gradient" />
                  </Button>
                </Link>
              </motion.div>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden text-foreground p-3 hover:bg-accent rounded-xl transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              <motion.div
                animate={{ rotate: isMobileMenuOpen ? 90 : 0 }}
                transition={{ duration: 0.3 }}
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </motion.div>
            </button>
          </div>
        </div>

        {/* Services Mega Menu */}
        <AnimatePresence>
          {showServicesMenu && (
            <motion.div
              className="absolute top-full left-0 right-0 bg-white dark:bg-slate-900 border-b border-border shadow-2xl"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              onMouseEnter={() => setShowServicesMenu(true)}
              onMouseLeave={() => setShowServicesMenu(false)}
            >
              <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="grid md:grid-cols-4 gap-6">
                  {servicesItems.map((service, index) => (
                    <Link
                      key={service.title}
                      to="/services"
                      className="group"
                    >
                      <motion.div
                        className="p-6 rounded-2xl bg-accent/50 hover:bg-accent transition-all duration-300 border-2 border-transparent hover:border-orange-600/30"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ y: -5 }}
                      >
                        <div className={`w-12 h-12 bg-gradient-to-br ${service.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                          <service.icon className="w-6 h-6 text-white" />
                        </div>
                        <h3 className="mb-2">{service.title}</h3>
                        <p className="text-sm text-foreground/60">{service.description}</p>
                      </motion.div>
                    </Link>
                  ))}
                </div>
                
                <div className="mt-8 pt-6 border-t border-border flex items-center justify-between">
                  <p className="text-sm text-foreground/60">
                    Need help choosing? <Link to="/contact" className="text-blue-600 hover:underline">Contact our team</Link>
                  </p>
                  <Link to="/services">
                    <Button variant="outline" className="group">
                      View All Services
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              className="lg:hidden bg-white/98 dark:bg-slate-900/98 backdrop-blur-xl border-t border-border"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <nav className="container mx-auto px-4 py-6 flex flex-col gap-2">
                {navItems.map((item) => {
                  const isActive = location.pathname === item.path;
                  return (
                    <Link
                      key={item.name}
                      to={item.path}
                      className={`px-5 py-4 rounded-xl transition-all duration-300 ${
                        isActive 
                          ? 'bg-gradient-to-r from-orange-600/10 via-amber-600/10 to-yellow-600/10 text-foreground border-2 border-orange-600/20' 
                          : 'text-foreground/70 hover:text-foreground hover:bg-accent'
                      }`}
                    >
                      {item.name}
                    </Link>
                  );
                })}
                <Link to="/contact" className="mt-4">
                  <Button className="w-full bg-gradient-to-r from-orange-600 via-amber-600 to-yellow-600 animate-gradient">
                    Get Started
                  </Button>
                </Link>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Search Modal */}
      <AnimatePresence>
        {showSearch && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowSearch(false)}
            />
            <motion.div
              className="fixed top-32 left-1/2 -translate-x-1/2 w-full max-w-2xl z-50 px-4"
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.3 }}
            >
              <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border-2 border-border p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Search className="w-6 h-6 text-foreground/40" />
                  <Input
                    type="text"
                    placeholder="Search for services, solutions, or pages..."
                    className="flex-1 text-lg border-0 focus-visible:ring-0 px-0"
                    autoFocus
                  />
                </div>
                <div className="text-sm text-foreground/60">
                  Try searching for "POS", "Software", or "Cloud"
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
