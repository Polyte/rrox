import { motion } from 'motion/react';
import { 
  Users, Target, Heart, Award, Globe, TrendingUp, MapPin, 
  Calendar, Shield, Zap, Code, Smartphone, CheckCircle
} from 'lucide-react';
import { Card } from '../components/ui/card';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { AfricanHeroSection } from '../components/AfricanHeroSection';
import { AfricanPattern } from '../components/AfricanPattern';

export default function AboutPage() {
  const values = [
    {
      icon: Heart,
      title: 'Ubuntu Philosophy',
      description: 'We believe in "I am because we are" - your success is our success, and we grow together as a community.',
      color: 'from-red-600 to-pink-600',
    },
    {
      icon: Globe,
      title: 'African Innovation',
      description: 'Solutions designed by Africans for Africans, understanding unique challenges like load shedding and connectivity.',
      color: 'from-orange-600 to-amber-600',
    },
    {
      icon: Shield,
      title: 'Trust & Transparency',
      description: 'No hidden fees, no corporate jargon. We speak your language and deliver exactly what we promise.',
      color: 'from-green-600 to-teal-600',
    },
    {
      icon: TrendingUp,
      title: 'Continuous Growth',
      description: 'We invest in our team and technology to bring you the latest innovations at affordable prices.',
      color: 'from-purple-600 to-indigo-600',
    },
  ];

  const milestones = [
    {
      year: '2009',
      title: 'Founded in Alberton',
      description: 'Started with a vision to empower local businesses with technology',
      icon: Calendar,
    },
    {
      year: '2012',
      title: 'First 100 Clients',
      description: 'Reached milestone of serving 100 South African businesses',
      icon: Users,
    },
    {
      year: '2016',
      title: 'Expanded Across Africa',
      description: 'Brought our solutions to Nigeria, Kenya, and Ghana',
      icon: Globe,
    },
    {
      year: '2020',
      title: 'Offline-First Innovation',
      description: 'Developed load-shedding-proof systems during the pandemic',
      icon: Zap,
    },
    {
      year: '2023',
      title: 'Mobile Money Integration',
      description: 'Integrated M-Pesa, MTN Money, and Airtel Money',
      icon: Smartphone,
    },
    {
      year: '2025',
      title: '500+ Happy Clients',
      description: 'Serving businesses across 5 African countries',
      icon: Award,
    },
  ];

  const team = [
    {
      name: 'Thabo Ndlovu',
      role: 'Founder & CEO',
      bio: 'Software engineer with 20+ years building systems for African markets',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
    },
    {
      name: 'Naledi Mabaso',
      role: 'Head of Product',
      bio: 'UX expert passionate about creating intuitive African-first interfaces',
      image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&h=400&fit=crop',
    },
    {
      name: 'Kwame Osei',
      role: 'Lead Developer',
      bio: 'Full-stack developer specializing in offline-first applications',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop',
    },
    {
      name: 'Amina Hassan',
      role: 'Support Manager',
      bio: 'Leading our 24/7 support team, fluent in 6 African languages',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop',
    },
  ];

  const stats = [
    { value: '500+', label: 'African Businesses', icon: Users },
    { value: '15+', label: 'Years Experience', icon: Calendar },
    { value: '5', label: 'Countries', icon: Globe },
    { value: '98%', label: 'Client Retention', icon: Award },
    { value: '24/7', label: 'Local Support', icon: Shield },
    { value: '50+', label: 'Team Members', icon: Users },
  ];

  const achievements = [
    {
      title: 'African Tech Innovation Award',
      year: '2023',
      organization: 'South African Tech Association',
    },
    {
      title: 'Best POS System for SMEs',
      year: '2022',
      organization: 'African Business Review',
    },
    {
      title: 'Top 10 Tech Companies in SA',
      year: '2021',
      organization: 'Tech South Africa',
    },
  ];

  const differentiators = [
    {
      title: 'We Understand Load Shedding',
      description: 'All our systems work offline and sync when power returns',
      icon: Zap,
    },
    {
      title: 'Mobile Money Built-In',
      description: 'Accept M-Pesa, MTN, Airtel Money out of the box',
      icon: Smartphone,
    },
    {
      title: 'Local Support Team',
      description: 'Based in Alberton, we can visit you in person',
      icon: MapPin,
    },
    {
      title: 'Affordable Pricing',
      description: 'No hidden fees, transparent South African pricing',
      icon: CheckCircle,
    },
    {
      title: 'Multi-Language',
      description: 'Support in English, Afrikaans, Zulu, Xhosa, and more',
      icon: Globe,
    },
    {
      title: 'African Payment Methods',
      description: 'Cash, cards, mobile money, and credit book tracking',
      icon: Code,
    },
  ];

  return (
    <div className="size-full">
      <AfricanHeroSection
        title="Building Technology for"
        subtitle="African Entrepreneurs"
        description="Based in Alberton, South Africa, we're on a mission to empower African businesses with technology that understands and solves real African challenges."
        ctaText="Join Our Journey"
        ctaLink="/contact"
        showStats={false}
      />

      {/* Our Story */}
      <section className="py-20 bg-white relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl sm:text-4xl lg:text-5xl mb-6">
                Our <span className="african-gradient-text">Story</span>
              </h2>
              <div className="space-y-4 text-lg text-gray-700 leading-relaxed">
                <p>
                  Founded in 2009 in Alberton, Gauteng, Roxton Enterprise started with a simple mission: 
                  make world-class technology accessible to African businesses of all sizes.
                </p>
                <p>
                  Our founder, Thabo Ndlovu, saw too many local businesses struggling with expensive, 
                  complicated systems that didn't understand African realities like load shedding, 
                  mobile money, or the need for offline operations.
                </p>
                <p>
                  Today, we're proud to serve over 500 businesses across South Africa, Nigeria, Kenya, 
                  Ghana, and Tanzania. From spaza shops to enterprise corporations, we deliver technology 
                  that works in African conditions, not just in Silicon Valley labs.
                </p>
                <p>
                  We're not just a tech company - we're your partners in growth, speaking your language 
                  and understanding your challenges because we face them too.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-gradient-to-r from-orange-600 to-amber-600 rounded-3xl blur-2xl opacity-20" />
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1742996111692-2d924f12a058?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwdGVhbSUyMG1lZXRpbmd8ZW58MXx8fHwxNzYwNzk3MTcxfDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Our team"
                className="relative rounded-3xl shadow-2xl w-full h-auto"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-br from-orange-50 via-amber-50 to-white relative overflow-hidden">
        <AfricanPattern variant="geometric" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl mb-4">
              By the <span className="african-gradient-text">Numbers</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="p-6 text-center hover:shadow-2xl transition-all duration-300 border-2 hover:border-orange-500/50 bg-white/80 backdrop-blur-sm">
                  <stat.icon className="w-8 h-8 mx-auto mb-3 text-orange-600" />
                  <div className="text-3xl mb-2 african-gradient-text">{stat.value}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl mb-4">
              Our <span className="african-gradient-text">Values</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              The principles that guide everything we do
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
                <Card className="p-6 h-full hover:shadow-2xl transition-all duration-500 border-2 hover:border-orange-500/30">
                  <div className={`w-14 h-14 bg-gradient-to-br ${value.color} rounded-2xl flex items-center justify-center mb-5`}>
                    <value.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl mb-3">{value.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{value.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* What Makes Us Different */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-orange-50/30 relative overflow-hidden">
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
              What Makes Us <span className="african-gradient-text">Different</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Technology built specifically for African business realities
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {differentiators.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="p-6 h-full hover:shadow-xl transition-all duration-300 border-2 hover:border-orange-500/30 bg-white/80 backdrop-blur-sm">
                  <item.icon className="w-10 h-10 text-orange-600 mb-4" />
                  <h3 className="text-xl mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl mb-4">
              Our <span className="african-gradient-text">Journey</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              15+ years of innovation and growth across Africa
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto relative">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-orange-600 via-amber-600 to-yellow-600 hidden lg:block" />
            
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="relative"
                >
                  <div className="flex items-center gap-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-orange-600 to-amber-600 rounded-2xl flex items-center justify-center text-white shadow-lg shrink-0">
                      <milestone.icon className="w-8 h-8" />
                    </div>
                    <Card className="flex-1 p-6 hover:shadow-xl transition-all duration-300 border-2 hover:border-orange-500/30">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="text-xl">{milestone.title}</h3>
                        <span className="text-sm african-gradient-text">{milestone.year}</span>
                      </div>
                      <p className="text-gray-600">{milestone.description}</p>
                    </Card>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-gradient-to-br from-orange-50 via-amber-50 to-white relative overflow-hidden">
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
              Meet Our <span className="african-gradient-text">Leadership Team</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              African tech leaders passionate about empowering businesses
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="overflow-hidden hover:shadow-2xl transition-all duration-300 border-2 hover:border-orange-500/30">
                  <div className="relative h-64 overflow-hidden">
                    <ImageWithFallback
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl mb-1">{member.name}</h3>
                    <p className="text-sm african-gradient-text mb-3">{member.role}</p>
                    <p className="text-sm text-gray-600">{member.bio}</p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards & Recognition */}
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
              Awards & <span className="african-gradient-text">Recognition</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="p-6 text-center hover:shadow-xl transition-all duration-300 border-2 hover:border-orange-500/30">
                  <Award className="w-12 h-12 mx-auto mb-4 text-orange-600" />
                  <h3 className="text-lg mb-2">{achievement.title}</h3>
                  <p className="text-sm text-gray-600 mb-1">{achievement.organization}</p>
                  <p className="text-xs african-gradient-text">{achievement.year}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
