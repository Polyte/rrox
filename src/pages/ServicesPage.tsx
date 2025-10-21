import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { 
  CreditCard, Code, Wrench, Headphones, CheckCircle, 
  ArrowRight, Smartphone, Cloud, Database, Settings,
  BarChart, Lock, Zap, RefreshCw, Globe, Wifi, Battery,
  Layers, Package, TrendingUp, Shield, Users
} from 'lucide-react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Badge } from '../components/ui/badge';
import { AfricanHeroSection } from '../components/AfricanHeroSection';
import { AfricanPattern } from '../components/AfricanPattern';

export default function ServicesPage() {
  const mainServices = [
    {
      icon: CreditCard,
      title: 'African-Optimized POS Systems',
      description: 'Point-of-sale solutions built for African markets. Handle load shedding, work offline, accept mobile money, and manage multi-currency transactions with ease.',
      features: [
        'Offline-first operation (works during load shedding)',
        'Mobile money integration (M-Pesa, MTN, Airtel)',
        'Multi-currency support (ZAR, NGN, KES, GHS)',
        'Cloud sync when online',
        'Inventory tracking with barcode scanning',
        'Customer loyalty programs',
        'SMS receipts for feature phones',
        'Multi-store management',
      ],
      benefits: [
        'Zero downtime during power cuts',
        'Accept all popular African payment methods',
        'Real-time business insights',
        'Reduce stock losses by 40%',
      ],
      image: 'https://images.unsplash.com/photo-1739269552506-377309b10c7c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwdGVjaG5vbG9neSUyMGJ1c2luZXNzfGVufDF8fHx8MTc2MDc5NjgyMnww&ixlib=rb-4.1.0&q=80&w=1080',
      gradient: 'from-orange-600 to-amber-600',
      price: 'From R5,999/month',
    },
    {
      icon: Code,
      title: 'Bespoke Software Development',
      description: 'Custom applications designed for African businesses. We understand connectivity challenges, mobile-first requirements, and the need for offline capabilities.',
      features: [
        'Progressive Web Apps (PWAs)',
        'Native mobile applications (iOS & Android)',
        'Cloud-based web platforms',
        'API development & integration',
        'Legacy system modernization',
        'E-commerce solutions',
        'Fintech & mobile banking',
        'Database design & optimization',
      ],
      benefits: [
        'Mobile-first design for African users',
        'Offline functionality built-in',
        'Optimized for low-bandwidth environments',
        'Local data storage for speed',
      ],
      image: 'https://images.unsplash.com/photo-1540058404349-2e5fabf32d75?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2ElMjBpbm5vdmF0aW9uJTIwdGVjaHxlbnwxfHx8fDE3NjA3OTY4MjN8MA&ixlib=rb-4.1.0&q=80&w=1080',
      gradient: 'from-green-600 to-emerald-600',
      price: 'Custom quote',
    },
    {
      icon: Wrench,
      title: 'System Integration & Migration',
      description: 'Seamlessly connect your existing systems or migrate to modern platforms. We ensure zero data loss and minimal downtime during the transition.',
      features: [
        'Payment gateway integration',
        'Accounting software sync (Sage, Xero)',
        'E-commerce platform integration',
        'Third-party API connections',
        'Data migration services',
        'Legacy system upgrades',
        'Custom middleware development',
        'Real-time data synchronization',
      ],
      benefits: [
        'All your systems working together',
        'Automated data flow',
        'Reduced manual errors',
        'Save 20+ hours per week',
      ],
      image: 'https://images.unsplash.com/photo-1758876202167-f81c995c3fdc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwbW9kZXJuJTIwb2ZmaWNlfGVufDF8fHx8MTc2MDc5NjgyMnww&ixlib=rb-4.1.0&q=80&w=1080',
      gradient: 'from-red-600 to-pink-600',
      price: 'From R15,000 once-off',
    },
    {
      icon: Headphones,
      title: '24/7 Local Support',
      description: 'South African-based support team that understands your business. Get help in English, Afrikaans, Zulu, or Xhosa via phone, WhatsApp, or on-site visits.',
      features: [
        '24/7 phone & WhatsApp support',
        'Multi-language assistance',
        'On-site support in Gauteng',
        'Remote troubleshooting',
        'Training & onboarding',
        'Regular system updates',
        'Preventive maintenance',
        'Dedicated account manager',
      ],
      benefits: [
        'Average response time: 5 minutes',
        'Same-day on-site visits (Gauteng)',
        'Speak to real people, not bots',
        'Training in your language',
      ],
      image: 'https://images.unsplash.com/photo-1625989744655-9bff7a23dac4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xvcmZ1bCUyMGFmcmljYW4lMjBtYXJrZXR8ZW58MXx8fHwxNzYwNzk2ODIzfDA&ixlib=rb-4.1.0&q=80&w=1080',
      gradient: 'from-purple-600 to-indigo-600',
      price: 'Included in all packages',
    },
  ];

  const additionalServices = [
    {
      icon: Cloud,
      title: 'Cloud Solutions',
      description: 'Scalable cloud infrastructure with African data centers',
      features: ['AWS & Azure setup', 'Data backup', 'Disaster recovery'],
    },
    {
      icon: Smartphone,
      title: 'Mobile Apps',
      description: 'iOS and Android apps optimized for African networks',
      features: ['Native development', 'Cross-platform', 'App store deployment'],
    },
    {
      icon: Database,
      title: 'Database Management',
      description: 'Efficient data storage and retrieval systems',
      features: ['SQL & NoSQL', 'Performance tuning', 'Data security'],
    },
    {
      icon: Lock,
      title: 'Cybersecurity',
      description: 'Protect your business from digital threats',
      features: ['Security audits', 'Penetration testing', 'Compliance'],
    },
    {
      icon: BarChart,
      title: 'Business Intelligence',
      description: 'Data analytics and reporting dashboards',
      features: ['Custom reports', 'Real-time dashboards', 'Predictive analytics'],
    },
    {
      icon: RefreshCw,
      title: 'Maintenance & Support',
      description: 'Ongoing system maintenance and updates',
      features: ['Bug fixes', 'Feature updates', 'Performance monitoring'],
    },
  ];

  const industrySpecific = [
    {
      industry: 'Retail & Spaza Shops',
      icon: Package,
      solutions: [
        'Fast checkout systems',
        'Inventory management',
        'Supplier ordering',
        'Credit book tracking',
      ],
      color: 'from-orange-600 to-red-600',
    },
    {
      industry: 'Restaurants & Taverns',
      icon: Layers,
      solutions: [
        'Table management',
        'Kitchen display systems',
        'Menu management',
        'Split billing',
      ],
      color: 'from-green-600 to-teal-600',
    },
    {
      industry: 'Mobile Money & Fintech',
      icon: TrendingUp,
      solutions: [
        'Secure transactions',
        'Wallet management',
        'Agent networks',
        'Compliance tools',
      ],
      color: 'from-purple-600 to-pink-600',
    },
    {
      industry: 'Salons & Beauty',
      icon: Users,
      solutions: [
        'Appointment booking',
        'Client management',
        'Service packages',
        'Commission tracking',
      ],
      color: 'from-amber-600 to-yellow-600',
    },
  ];

  const processSteps = [
    {
      step: '1',
      title: 'Free Consultation',
      description: 'We visit your business (in Gauteng) or chat via WhatsApp to understand your needs',
      icon: Headphones,
    },
    {
      step: '2',
      title: 'Custom Proposal',
      description: 'Receive a detailed proposal with pricing, timeline, and feature list within 48 hours',
      icon: CheckCircle,
    },
    {
      step: '3',
      title: 'Development & Testing',
      description: 'We build your solution with regular updates and testing with your team',
      icon: Code,
    },
    {
      step: '4',
      title: 'Training & Launch',
      description: 'Comprehensive training for your staff and seamless deployment',
      icon: Zap,
    },
    {
      step: '5',
      title: 'Ongoing Support',
      description: '24/7 support and regular updates to keep your system running smoothly',
      icon: Shield,
    },
  ];

  return (
    <div className="size-full">
      <AfricanHeroSection
        title="Technology Solutions for"
        subtitle="African Businesses"
        description="From POS systems that work during load shedding to custom software built for African markets. We deliver solutions that understand your challenges."
        ctaText="Get a Free Consultation"
        ctaLink="/contact"
        showStats={false}
      />

      {/* Main Services */}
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
              Our <span className="african-gradient-text">Core Services</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Comprehensive technology solutions designed specifically for African businesses
            </p>
          </motion.div>

          <div className="space-y-20">
            {mainServices.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}
              >
                {/* Content */}
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-orange-100 to-amber-100 rounded-full mb-6">
                    <service.icon className="w-5 h-5 text-orange-600" />
                    <Badge className="bg-transparent border-0 p-0 african-gradient-text">
                      {service.price}
                    </Badge>
                  </div>

                  <h3 className="text-2xl sm:text-3xl lg:text-4xl mb-4">{service.title}</h3>
                  <p className="text-lg text-gray-700 mb-6">{service.description}</p>

                  <div className="mb-6">
                    <h4 className="mb-4">Features:</h4>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {service.features.map((feature) => (
                        <div key={feature} className="flex items-start gap-2">
                          <CheckCircle className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                          <span className="text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mb-8">
                    <h4 className="mb-4">Key Benefits:</h4>
                    <div className="space-y-2">
                      {service.benefits.map((benefit) => (
                        <div key={benefit} className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-gradient-to-r from-orange-600 to-amber-600" />
                          <span className="text-gray-700">{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Link to="/contact">
                    <Button
                      size="lg"
                      className={`bg-gradient-to-r ${service.gradient} hover:shadow-2xl transition-all duration-300 group`}
                    >
                      Learn More
                      <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </div>

                {/* Image */}
                <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                  <div className="relative">
                    <div className={`absolute -inset-4 bg-gradient-to-r ${service.gradient} rounded-3xl blur-2xl opacity-20`} />
                    <ImageWithFallback
                      src={service.image}
                      alt={service.title}
                      className="relative rounded-3xl shadow-2xl w-full h-auto"
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Industry-Specific Solutions */}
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
              Industry-Specific <span className="african-gradient-text">Solutions</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Tailored solutions for different African business sectors
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {industrySpecific.map((item, index) => (
              <motion.div
                key={item.industry}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="p-6 h-full hover:shadow-2xl transition-all duration-500 border-2 hover:border-orange-500/30 bg-white/80 backdrop-blur-sm">
                  <div className={`w-14 h-14 bg-gradient-to-br ${item.color} rounded-2xl flex items-center justify-center mb-5`}>
                    <item.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl mb-4">{item.industry}</h3>
                  <ul className="space-y-2">
                    {item.solutions.map((solution) => (
                      <li key={solution} className="flex items-center gap-2 text-sm text-gray-600">
                        <div className="w-1.5 h-1.5 rounded-full bg-orange-600" />
                        {solution}
                      </li>
                    ))}
                  </ul>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl mb-4">
              Additional <span className="african-gradient-text">Services</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Comprehensive technology services to support your digital transformation
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {additionalServices.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="p-6 h-full hover:shadow-2xl transition-all duration-300 border-2 hover:border-orange-500/30 group cursor-pointer">
                  <service.icon className="w-12 h-12 text-orange-600 mb-4 group-hover:scale-110 transition-transform duration-300" />
                  <h3 className="text-xl mb-2">{service.title}</h3>
                  <p className="text-gray-600 mb-4">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm text-gray-600">
                        <CheckCircle className="w-4 h-4 text-green-600" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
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
              Our <span className="african-gradient-text">Process</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              From consultation to launch in 5 simple steps
            </p>
          </motion.div>

          <div className="max-w-5xl mx-auto">
            {processSteps.map((process, index) => (
              <motion.div
                key={process.step}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative"
              >
                <div className={`flex items-center gap-6 mb-8 ${index % 2 === 1 ? 'flex-row-reverse' : ''}`}>
                  <div className="w-16 h-16 bg-gradient-to-br from-orange-600 to-amber-600 rounded-2xl flex items-center justify-center text-white text-2xl shrink-0 shadow-lg">
                    {process.step}
                  </div>
                  <Card className="flex-1 p-6 hover:shadow-xl transition-all duration-300 border-2 hover:border-orange-500/30">
                    <div className="flex items-start gap-4">
                      <process.icon className="w-8 h-8 text-orange-600 shrink-0" />
                      <div>
                        <h3 className="text-xl mb-2">{process.title}</h3>
                        <p className="text-gray-600">{process.description}</p>
                      </div>
                    </div>
                  </Card>
                </div>
                {index < processSteps.length - 1 && (
                  <div className="absolute left-8 top-16 w-0.5 h-8 bg-gradient-to-b from-orange-600 to-amber-600" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-orange-600 via-amber-600 to-yellow-600 relative overflow-hidden">
        <AfricanPattern variant="kente" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl sm:text-4xl lg:text-5xl mb-6 text-white">
                Ready to Get Started?
              </h2>
              <p className="text-lg text-white/90 mb-10 max-w-3xl mx-auto">
                Get a free consultation and custom quote for your business. We'll visit you in Gauteng or chat via WhatsApp.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/contact">
                  <Button
                    size="lg"
                    className="bg-white text-orange-700 hover:bg-gray-100 hover:shadow-2xl transition-all duration-300 px-8"
                  >
                    Get Free Consultation
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
