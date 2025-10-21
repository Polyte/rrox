import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, Star, TrendingUp, Shield, Zap, Users, Building2, Award, Code, HeadphonesIcon, 
  Rocket, Target, Heart, Globe, Lightbulb, CheckCircle2, MapPin, Phone 
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { AfricanPattern } from '../components/AfricanPattern';

export default function HomePage() {
  const features = [
    {
      icon: Zap,
      title: 'Lightning Fast Performance',
      description: 'Optimized systems built for African markets with low-latency solutions',
      gradient: 'from-orange-600 to-red-600',
    },
    {
      icon: Shield,
      title: 'Secure & Reliable',
      description: 'Bank-grade security protecting your data and transactions',
      gradient: 'from-green-600 to-teal-600',
    },
    {
      icon: Users,
      title: 'Local Expert Support',
      description: '24/7 dedicated South African support team in Alberton',
      gradient: 'from-amber-600 to-yellow-600',
    },
    {
      icon: TrendingUp,
      title: 'Scalable Solutions',
      description: 'Grow from startup to enterprise with our flexible systems',
      gradient: 'from-purple-600 to-pink-600',
    },
  ];

  const testimonials = [
    {
      name: 'Thabo Mabaso',
      role: 'CEO, Ubuntu Retail Chain',
      content: 'Roxton Enterprise transformed our 15-store operation across Gauteng. The POS system handles our peak traffic beautifully, and the support team speaks our language - literally and figuratively.',
      rating: 5,
      location: 'Johannesburg, SA',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop',
    },
    {
      name: 'Amara Okafor',
      role: 'CTO, Lagos Tech Solutions',
      content: 'Working with Roxton was a game-changer for our fintech startup. They understand African tech challenges and built custom software that works offline-first. Brilliant team!',
      rating: 5,
      location: 'Lagos, Nigeria',
      image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=150&h=150&fit=crop',
    },
    {
      name: 'Lethabo Molefe',
      role: 'Owner, The Braai Spot',
      content: 'Our restaurant needed a system that could handle rush hours and load shedding. Roxton delivered both! The offline mode saved us during power outages.',
      rating: 5,
      location: 'Alberton, SA',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop',
    },
    {
      name: 'Kwame Asante',
      role: 'Director, Accra Business Hub',
      content: 'From concept to deployment in 6 weeks. Roxton understands African business needs and delivers enterprise-grade solutions at fair prices.',
      rating: 5,
      location: 'Accra, Ghana',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop',
    },
  ];

  const industries = [
    {
      icon: Building2,
      title: 'Retail & Commerce',
      description: 'POS systems for retail stores, spaza shops, and malls',
      projects: '200+',
      gradient: 'from-orange-600 to-amber-600',
    },
    {
      icon: Code,
      title: 'Technology & Startups',
      description: 'Custom software for African tech innovators',
      projects: '150+',
      gradient: 'from-green-600 to-emerald-600',
    },
    {
      icon: HeadphonesIcon,
      title: 'Hospitality',
      description: 'Systems for restaurants, hotels, and entertainment',
      projects: '100+',
      gradient: 'from-red-600 to-pink-600',
    },
    {
      icon: Award,
      title: 'Enterprise',
      description: 'Scalable solutions for large African organizations',
      projects: '50+',
      gradient: 'from-purple-600 to-indigo-600',
    },
  ];

  const caseStudies = [
    {
      company: 'Ubuntu Stores',
      industry: 'Retail Chain',
      challenge: 'Managing inventory across 15 locations',
      solution: 'Cloud-based POS with real-time sync',
      result: '40% reduction in stock discrepancies',
      image: 'https://images.unsplash.com/photo-1739269552506-377309b10c7c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwdGVjaG5vbG9neSUyMGJ1c2luZXNzfGVufDF8fHx8MTc2MDc5NjgyMnww&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      company: 'Jozi Eats',
      industry: 'Restaurant Group',
      challenge: 'Load shedding disrupting operations',
      solution: 'Offline-first POS with mobile ordering',
      result: 'Zero downtime during power cuts',
      image: 'https://images.unsplash.com/photo-1758876202167-f81c995c3fdc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwbW9kZXJuJTIwb2ZmaWNlfGVufDF8fHx8MTc2MDc5NjgyMnww&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      company: 'African Innovations',
      industry: 'Tech Startup',
      challenge: 'Building MVP for mobile banking',
      solution: 'Custom fintech platform',
      result: '10,000 users in first month',
      image: 'https://images.unsplash.com/photo-1540058404349-2e5fabf32d75?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2ElMjBpbm5vdmF0aW9uJTIwdGVjaHxlbnwxfHx8fDE3NjA3OTY4MjN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
  ];

  const values = [
    {
      icon: Heart,
      title: 'Ubuntu Philosophy',
      description: 'We believe in collective success - your growth is our growth',
      color: 'text-red-600',
    },
    {
      icon: Lightbulb,
      title: 'African Innovation',
      description: 'Solutions designed for African challenges and opportunities',
      color: 'text-yellow-600',
    },
    {
      icon: Globe,
      title: 'Global Standards',
      description: 'World-class technology with local understanding',
      color: 'text-green-600',
    },
    {
      icon: Target,
      title: 'Results Driven',
      description: 'We measure success by your business growth',
      color: 'text-orange-600',
    },
  ];

  return (
    <div className="size-full">
      {/* Hero Section with African Aesthetic */}
      <section className="relative min-h-[650px] lg:min-h-[750px] flex items-center justify-center overflow-hidden bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">
        <AfricanPattern variant="geometric" />
        
        {/* Animated Gradient Orbs */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-br from-orange-500/30 to-red-500/30 rounded-full blur-3xl animate-blob" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-br from-yellow-500/30 to-amber-500/30 rounded-full blur-3xl animate-blob animation-delay-2000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gradient-to-br from-green-500/20 to-teal-500/20 rounded-full blur-3xl animate-blob animation-delay-4000" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-20">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left Content */}
              <div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-white/80 backdrop-blur-sm rounded-full shadow-lg mb-8 border-2 border-orange-500/20"
                >
                  <MapPin className="w-5 h-5 text-orange-600" />
                  <span className="bg-gradient-to-r from-orange-600 via-amber-600 to-yellow-600 bg-clip-text text-transparent">
                    Proudly South African • Based in Alberton
                  </span>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="text-4xl sm:text-5xl lg:text-6xl mb-6 leading-tight"
                >
                  Empowering African <br />
                  <span className="african-gradient-text">Business Innovation</span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="text-lg sm:text-xl text-gray-700 mb-8 leading-relaxed"
                >
                  From cutting-edge POS systems to bespoke software development, we deliver technology solutions built for African businesses, by Africans who understand your unique challenges.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="flex flex-col sm:flex-row gap-4 mb-8"
                >
                  <Link to="/contact">
                    <Button
                      size="lg"
                      className="bg-gradient-to-r from-orange-600 via-amber-600 to-yellow-600 hover:shadow-2xl hover:shadow-orange-500/50 transition-all duration-300 group text-white px-8"
                    >
                      Start Your Journey
                      <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                  <Link to="/services">
                    <Button
                      size="lg"
                      variant="outline"
                      className="border-2 border-orange-600 text-orange-700 hover:bg-orange-50 px-8 group"
                    >
                      Explore Solutions
                      <Rocket className="ml-2 w-5 h-5 group-hover:-translate-y-1 transition-transform" />
                    </Button>
                  </Link>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  className="flex items-center gap-6 text-sm"
                >
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                    <span className="text-gray-700">500+ African Businesses</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                    <span className="text-gray-700">15+ Years Excellence</span>
                  </div>
                </motion.div>
              </div>

              {/* Right Image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="relative"
              >
                <div className="relative">
                  <div className="absolute -inset-4 bg-gradient-to-r from-orange-600 via-amber-600 to-yellow-600 rounded-3xl blur-2xl opacity-30 animate-pulse-african" />
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1655720357761-f18ea9e5e7e6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwZW50cmVwcmVuZXVyJTIwYnVzaW5lc3N8ZW58MXx8fHwxNzYwNzk2ODIzfDA&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="African business innovation"
                    className="relative rounded-3xl shadow-2xl w-full h-auto"
                  />
                  
                  {/* Floating Stats Card */}
                  <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.8 }}
                    className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-2xl p-6 border-2 border-orange-500/20"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-green-600 to-emerald-600 rounded-xl flex items-center justify-center">
                        <TrendingUp className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <div className="text-2xl bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">98%</div>
                        <div className="text-sm text-gray-600">Client Satisfaction</div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent pointer-events-none" />
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl mb-4">
              The <span className="african-gradient-text">Ubuntu</span> Way
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Our philosophy is rooted in African values - community, innovation, and excellence working together
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="p-6 h-full hover:shadow-2xl transition-all duration-500 border-2 hover:border-orange-500/30 group">
                  <div className={`w-14 h-14 bg-gradient-to-br from-orange-500 to-amber-500 rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                    <value.icon className={`w-7 h-7 ${value.color}`} />
                  </div>
                  <h3 className="text-xl mb-3">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-br from-orange-50 via-amber-50 to-white relative overflow-hidden">
        <AfricanPattern variant="modern" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl mb-4">
              Why Choose <span className="african-gradient-text">Roxton Enterprise</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Technology solutions built specifically for African business challenges
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="p-6 h-full hover:shadow-2xl transition-all duration-500 border-2 hover:border-orange-500/50 group cursor-pointer bg-white/80 backdrop-blur-sm">
                  <motion.div
                    className={`w-14 h-14 bg-gradient-to-br ${feature.gradient} rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <feature.icon className="w-7 h-7 text-white" />
                  </motion.div>
                  <h3 className="text-xl mb-3">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl mb-4">
              Industries We <span className="african-gradient-text">Serve</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Delivering specialized solutions across multiple African sectors
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {industries.map((industry, index) => (
              <motion.div
                key={industry.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="p-6 text-center hover:shadow-2xl transition-all duration-300 border-2 hover:border-orange-500/30 group">
                  <div className={`w-14 h-14 bg-gradient-to-br ${industry.gradient} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <industry.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl mb-2">{industry.title}</h3>
                  <p className="text-sm text-gray-600 mb-3">{industry.description}</p>
                  <p className="text-xs african-gradient-text">
                    {industry.projects} Projects Completed
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies Section */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-orange-50/30 relative overflow-hidden">
        <AfricanPattern variant="tribal" className="opacity-5" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl mb-4">
              Success <span className="african-gradient-text">Stories</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Real African businesses achieving real results with our solutions
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {caseStudies.map((study, index) => (
              <motion.div
                key={study.company}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <Card className="overflow-hidden hover:shadow-2xl transition-all duration-300 border-2 hover:border-orange-500/30 group">
                  <div className="relative h-48 overflow-hidden">
                    <ImageWithFallback
                      src={study.image}
                      alt={study.company}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-xl text-white mb-1">{study.company}</h3>
                      <p className="text-sm text-white/80">{study.industry}</p>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="mb-4">
                      <p className="text-sm text-gray-500 mb-1">Challenge</p>
                      <p className="text-gray-700">{study.challenge}</p>
                    </div>
                    <div className="mb-4">
                      <p className="text-sm text-gray-500 mb-1">Solution</p>
                      <p className="text-gray-700">{study.solution}</p>
                    </div>
                    <div className="pt-4 border-t border-gray-200">
                      <p className="text-sm african-gradient-text">
                        <strong>Result:</strong> {study.result}
                      </p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 lg:py-32 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl mb-4">
              What <span className="african-gradient-text">African Leaders</span> Say
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Hear from businesses across Africa that we've helped transform
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="p-6 h-full hover:shadow-2xl transition-all duration-300 border-2 hover:border-orange-500/30">
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-500 text-yellow-500" />
                    ))}
                  </div>
                  <p className="text-gray-700 mb-6 italic leading-relaxed text-sm">
                    "{testimonial.content}"
                  </p>
                  <div className="flex items-center gap-3 mt-auto">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-orange-600 to-yellow-600 flex items-center justify-center text-white">
                      {testimonial.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <div className="text-gray-900">{testimonial.name}</div>
                      <div className="text-xs text-gray-600">{testimonial.role}</div>
                      <div className="text-xs text-orange-600 flex items-center gap-1 mt-1">
                        <MapPin className="w-3 h-3" />
                        {testimonial.location}
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-32 bg-gradient-to-br from-orange-600 via-amber-600 to-yellow-600 relative overflow-hidden">
        <AfricanPattern variant="kente" />
        
        {/* Decorative elements */}
        <div className="absolute top-10 right-10 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-10 w-80 h-80 bg-red-600/20 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl sm:text-4xl lg:text-5xl mb-6 text-white">
                Ready to Transform Your Business with African Excellence?
              </h2>
              <p className="text-lg text-white/90 mb-10 leading-relaxed max-w-3xl mx-auto">
                Join hundreds of African businesses that have elevated their operations with our innovative solutions. 
                Let's discuss how we can help you achieve your goals.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/contact">
                  <Button 
                    size="lg" 
                    className="bg-white text-orange-700 hover:bg-gray-100 hover:shadow-2xl transition-all duration-300 group px-8"
                  >
                    <Phone className="mr-2 w-5 h-5" />
                    Get Started Today
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Link to="/services">
                  <Button 
                    size="lg" 
                    variant="outline" 
                    className="border-2 border-white text-white hover:bg-white/10 px-8"
                  >
                    View Our Services
                  </Button>
                </Link>
              </div>

              {/* Contact Info */}
              <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6 text-white">
                <div className="flex items-center gap-2">
                  <MapPin className="w-5 h-5" />
                  <span>Alberton, South Africa</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-5 h-5" />
                  <span>+27 11 XXX XXXX</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
