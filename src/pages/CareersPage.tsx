import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { 
  Briefcase, MapPin, Clock, DollarSign, Heart, Users, 
  TrendingUp, Award, Coffee, Laptop, Book, Lightbulb,
  ArrowRight, CheckCircle, Globe, Code, Headphones, Smartphone
} from 'lucide-react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { AfricanHeroSection } from '../components/AfricanHeroSection';
import { AfricanPattern } from '../components/AfricanPattern';

export default function CareersPage() {
  const openPositions = [
    {
      title: 'Senior Full-Stack Developer',
      location: 'Alberton, Gauteng (Hybrid)',
      type: 'Full-time',
      salary: 'R45k - R65k/month',
      description: 'Build offline-first applications for African markets. Work with React, Node.js, and mobile technologies.',
      requirements: [
        '5+ years full-stack experience',
        'React & Node.js expertise',
        'Experience with PWAs',
        'Understanding of African tech challenges',
      ],
      gradient: 'from-orange-600 to-amber-600',
      icon: Code,
    },
    {
      title: 'Customer Success Manager',
      location: 'Alberton, Gauteng',
      type: 'Full-time',
      salary: 'R25k - R35k/month',
      description: 'Help African businesses succeed with our technology. Fluency in African languages a plus.',
      requirements: [
        '3+ years in customer success',
        'Excellent communication skills',
        'Multilingual (English + African language)',
        'Technical aptitude',
      ],
      gradient: 'from-green-600 to-teal-600',
      icon: Users,
    },
    {
      title: 'Technical Support Specialist',
      location: 'Alberton, Gauteng',
      type: 'Full-time',
      salary: 'R18k - R28k/month',
      description: 'Provide 24/7 support to clients across Africa. Work shifts including nights/weekends.',
      requirements: [
        '2+ years in tech support',
        'Problem-solving skills',
        'Patience and empathy',
        'Able to work shifts',
      ],
      gradient: 'from-purple-600 to-pink-600',
      icon: Headphones,
    },
    {
      title: 'Mobile App Developer',
      location: 'Remote (South Africa)',
      type: 'Contract',
      salary: 'R500 - R800/hour',
      description: 'Build native mobile apps for Android and iOS with offline-first architecture.',
      requirements: [
        'React Native or Flutter',
        'Experience with offline storage',
        'Published apps on stores',
        'Portfolio required',
      ],
      gradient: 'from-blue-600 to-cyan-600',
      icon: Smartphone,
    },
    {
      title: 'Sales Executive',
      location: 'Johannesburg & Pretoria',
      type: 'Full-time + Commission',
      salary: 'R20k base + uncapped commission',
      description: 'Sell our POS and software solutions to retail and hospitality businesses.',
      requirements: [
        'Proven sales track record',
        'Own transport essential',
        'Knowledge of retail/hospitality',
        'Hunter mentality',
      ],
      gradient: 'from-red-600 to-orange-600',
      icon: Briefcase,
    },
    {
      title: 'Junior Developer (Internship)',
      location: 'Alberton, Gauteng',
      type: 'Internship (6 months)',
      salary: 'R8k - R12k/month',
      description: 'Learn from experienced developers. Perfect for recent graduates.',
      requirements: [
        'Computer Science degree/diploma',
        'Knowledge of JavaScript',
        'Passion for learning',
        'Available full-time',
      ],
      gradient: 'from-yellow-600 to-amber-600',
      icon: Book,
    },
  ];

  const benefits = [
    {
      icon: Heart,
      title: 'Medical Aid',
      description: 'Full medical aid cover for you and your family',
    },
    {
      icon: TrendingUp,
      title: 'Career Growth',
      description: 'Clear career progression paths and mentorship',
    },
    {
      icon: Coffee,
      title: 'Flexible Hours',
      description: 'Work-life balance with flexible working arrangements',
    },
    {
      icon: Laptop,
      title: 'Latest Tech',
      description: 'MacBook Pro or choice of high-end laptop',
    },
    {
      icon: Book,
      title: 'Learning Budget',
      description: 'R10k/year for courses, books, and conferences',
    },
    {
      icon: Award,
      title: 'Performance Bonus',
      description: 'Quarterly bonuses based on company performance',
    },
    {
      icon: Users,
      title: 'Team Building',
      description: 'Regular team outings and annual company retreat',
    },
    {
      icon: Globe,
      title: 'Remote Options',
      description: 'Hybrid work model with remote flexibility',
    },
  ];

  const values = [
    {
      title: 'Ubuntu Spirit',
      description: 'We succeed together as a team, not as individuals',
      icon: Heart,
    },
    {
      title: 'African Excellence',
      description: 'Building world-class technology from Africa',
      icon: Award,
    },
    {
      title: 'Continuous Learning',
      description: 'Always growing, always improving',
      icon: Lightbulb,
    },
    {
      title: 'Customer First',
      description: 'Our clients success is our success',
      icon: Users,
    },
  ];

  const perks = [
    'Monthly team lunches',
    'Unlimited coffee & snacks',
    'Standing desks',
    'Pet-friendly office',
    'Braai Friday once a month',
    'Birthday leave day',
    'Home office setup budget',
    'Gym membership subsidy',
    'Data & WiFi allowance',
    'Parking provided',
    'Study leave for exams',
    'Volunteer day off per quarter',
  ];

  return (
    <div className="size-full">
      <AfricanHeroSection
        title="Join the"
        subtitle="Roxton Family"
        description="Build technology that empowers African businesses. Work with a diverse, talented team solving real problems for real people across the continent."
        ctaText="View Open Positions"
        ctaLink="#positions"
        showStats={false}
      />

      {/* Why Join Us */}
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
              Why <span className="african-gradient-text">Roxton</span>?
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              More than just a job - it's a mission to transform African business
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="p-6 h-full hover:shadow-xl transition-all duration-300 border-2 hover:border-orange-500/30 text-center">
                  <value.icon className="w-12 h-12 mx-auto mb-4 text-orange-600" />
                  <h3 className="text-xl mb-2">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-gradient-to-br from-orange-50 via-amber-50 to-white relative overflow-hidden">
        <AfricanPattern variant="geometric" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl mb-4">
              Benefits & <span className="african-gradient-text">Perks</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              We take care of our team so they can take care of our clients
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="p-6 h-full hover:shadow-xl transition-all duration-300 border-2 hover:border-orange-500/30 bg-white/80 backdrop-blur-sm">
                  <benefit.icon className="w-10 h-10 text-orange-600 mb-4" />
                  <h3 className="text-lg mb-2">{benefit.title}</h3>
                  <p className="text-sm text-gray-600">{benefit.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Additional Perks Grid */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <Card className="p-8 bg-white/90 backdrop-blur-sm">
              <h3 className="text-2xl mb-6 text-center">And More...</h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {perks.map((perk) => (
                  <div key={perk} className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 shrink-0" />
                    <span className="text-gray-700">{perk}</span>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Open Positions */}
      <section id="positions" className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl mb-4">
              Open <span className="african-gradient-text">Positions</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Find your perfect role and start making an impact
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-6">
            {openPositions.map((position, index) => (
              <motion.div
                key={position.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="p-6 h-full hover:shadow-2xl transition-all duration-300 border-2 hover:border-orange-500/30 group">
                  <div className="flex items-start gap-4 mb-4">
                    <div className={`w-12 h-12 bg-gradient-to-br ${position.gradient} rounded-xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                      <position.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl mb-2">{position.title}</h3>
                      <div className="flex flex-wrap gap-2 mb-3">
                        <Badge variant="outline" className="border-orange-500/50 text-orange-700">
                          <MapPin className="w-3 h-3 mr-1" />
                          {position.location}
                        </Badge>
                        <Badge variant="outline" className="border-green-500/50 text-green-700">
                          <Clock className="w-3 h-3 mr-1" />
                          {position.type}
                        </Badge>
                        <Badge variant="outline" className="border-blue-500/50 text-blue-700">
                          <DollarSign className="w-3 h-3 mr-1" />
                          {position.salary}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  <p className="text-gray-700 mb-4">{position.description}</p>

                  <div className="mb-6">
                    <h4 className="text-sm mb-3 text-gray-600">Key Requirements:</h4>
                    <ul className="space-y-2">
                      {position.requirements.map((req) => (
                        <li key={req} className="flex items-start gap-2 text-sm text-gray-700">
                          <CheckCircle className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
                          {req}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link to="/contact">
                    <Button
                      className={`w-full bg-gradient-to-r ${position.gradient} hover:shadow-xl transition-all duration-300 group`}
                    >
                      Apply Now
                      <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mt-12"
          >
            <Card className="p-8 max-w-2xl mx-auto border-2 border-orange-500/20">
              <Lightbulb className="w-12 h-12 mx-auto mb-4 text-orange-600" />
              <h3 className="text-2xl mb-3">Don't See Your Role?</h3>
              <p className="text-gray-600 mb-6">
                We're always looking for talented people. Send us your CV and let's chat about how you can contribute to our mission.
              </p>
              <Link to="/contact">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-orange-600 via-amber-600 to-yellow-600 hover:shadow-xl transition-all duration-300"
                >
                  Send Your CV
                </Button>
              </Link>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Hiring Process */}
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
            <h2 className="text-3xl sm:text-4xl mb-4">
              Our Hiring <span className="african-gradient-text">Process</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Simple, transparent, and respectful of your time
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { step: '1', title: 'Apply', description: 'Submit your application via our contact form' },
              { step: '2', title: 'Screen', description: 'Initial call to discuss your background (15 min)' },
              { step: '3', title: 'Interview', description: 'Technical/role-specific interview (1-2 hours)' },
              { step: '4', title: 'Offer', description: 'Decision within 48 hours, offer if successful' },
            ].map((phase, index) => (
              <motion.div
                key={phase.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="p-6 text-center hover:shadow-xl transition-all duration-300 border-2 hover:border-orange-500/30 bg-white/80 backdrop-blur-sm">
                  <div className="w-12 h-12 mx-auto mb-4 bg-gradient-to-br from-orange-600 to-amber-600 rounded-full flex items-center justify-center text-white text-xl">
                    {phase.step}
                  </div>
                  <h3 className="text-lg mb-2">{phase.title}</h3>
                  <p className="text-sm text-gray-600">{phase.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mt-12"
          >
            <p className="text-gray-600 max-w-2xl mx-auto">
              <strong>Average time to hire:</strong> 1-2 weeks from application to offer. 
              We respect your time and provide feedback at every stage.
            </p>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-orange-600 via-amber-600 to-yellow-600 relative overflow-hidden">
        <AfricanPattern variant="kente" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl sm:text-4xl lg:text-5xl mb-6 text-white">
                Ready to Make an Impact?
              </h2>
              <p className="text-lg text-white/90 mb-10">
                Join our team and help build technology that transforms African businesses
              </p>
              <Link to="/contact">
                <Button
                  size="lg"
                  className="bg-white text-orange-700 hover:bg-gray-100 hover:shadow-2xl transition-all duration-300 px-8"
                >
                  Apply Today
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
