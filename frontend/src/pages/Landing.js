import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Code, Brain, Cloud, Layers, CheckCircle } from 'lucide-react';

const services = [
  {
    id: 'website-development',
    title: 'Website Development',
    description: 'Custom websites that convert visitors into customers',
    icon: Code,
    image: 'https://images.unsplash.com/photo-1632893037506-aac33bf18107?crop=entropy&cs=srgb&fm=jpg&q=85',
    path: '/services/website-development',
  },
  {
    id: 'ai-automation',
    title: 'AI Automation',
    description: 'Intelligent solutions to streamline your workflow',
    icon: Brain,
    image: 'https://images.unsplash.com/photo-1675044794023-2c70962f4899?crop=entropy&cs=srgb&fm=jpg&q=85',
    path: '/services/ai-automation',
  },
  {
    id: 'full-stack',
    title: 'Full Stack Applications',
    description: 'End-to-end application development solutions',
    icon: Layers,
    image: 'https://images.unsplash.com/photo-1710343320648-1aeffd9ccf80?crop=entropy&cs=srgb&fm=jpg&q=85',
    path: '/services/full-stack',
  },
  {
    id: 'cloud-support',
    title: 'Cloud Support',
    description: 'Scalable infrastructure for modern businesses',
    icon: Cloud,
    image: 'https://images.unsplash.com/photo-1633412802994-5c058f151b66?crop=entropy&cs=srgb&fm=jpg&q=85',
    path: '/services/cloud-support',
  },
];

const features = [
  'New-era team with smart, modern approaches',
  'Fast turnaround times',
  '24/7 support available',
  'Scalable solutions',
];

export default function Landing() {
  return (
    <div className="min-h-screen" data-testid="landing-page">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden" data-testid="hero-section">
        <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-creative-highlight/5"></div>
        
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-32 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold mb-6 text-balance" data-testid="hero-title">
              Transform Your Business with
              <span className="text-accent"> Tech V3</span>
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground mb-8 max-w-2xl mx-auto font-body" data-testid="hero-subtitle">
              We provide IT solutions to businesses of all sizes. From websites to AI automation,
              full-stack applications to cloud support - we've got you covered.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link to="/contact">
                <motion.button
                  whileHover={{ y: -2 }}
                  data-testid="hero-cta-primary"
                  className="bg-accent text-white px-8 py-3.5 rounded-md font-medium shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2"
                >
                  Get Started
                  <ArrowRight size={18} />
                </motion.button>
              </Link>
              <Link to="/services">
                <motion.button
                  whileHover={{ y: -2 }}
                  data-testid="hero-cta-secondary"
                  className="border-2 border-primary text-primary px-8 py-3.5 rounded-md font-medium hover:bg-primary hover:text-white transition-all duration-300"
                >
                  View Services
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section - Bento Grid */}
      <section className="py-24 px-6 md:px-12" data-testid="services-section">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4" data-testid="services-title">
              Our Services
            </h2>
            <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto font-body">
              Whatever you need, we can deliver it for you
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={index === 0 ? 'md:col-span-2' : ''}
                >
                  <Link to={service.path}>
                    <div
                      data-testid={`service-card-${service.id}`}
                      className="group relative bg-white border border-border rounded-md overflow-hidden hover:border-accent/50 hover:shadow-md transition-all duration-300 h-full"
                    >
                      <div className={`grid ${index === 0 ? 'md:grid-cols-2' : 'grid-cols-1'} h-full`}>
                        <div className="p-8 md:p-12 flex flex-col justify-center">
                          <div className="w-12 h-12 bg-accent/10 rounded-md flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                            <Icon className="text-accent" size={24} />
                          </div>
                          <h3 className="text-2xl font-heading font-semibold mb-3" data-testid={`service-title-${service.id}`}>
                            {service.title}
                          </h3>
                          <p className="text-muted-foreground font-body mb-4">
                            {service.description}
                          </p>
                          <div className="flex items-center text-accent font-medium group-hover:gap-2 transition-all">
                            Learn more
                            <ArrowRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
                          </div>
                        </div>
                        <div className={`relative ${index === 0 ? 'h-64 md:h-auto' : 'h-48'} overflow-hidden`}>
                          <img
                            src={service.image}
                            alt={service.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 px-6 md:px-12 bg-secondary/30" data-testid="why-choose-section">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6" data-testid="why-choose-title">
                Why Choose Tech V3?
              </h2>
              <p className="text-muted-foreground font-body mb-8">
                We're a new-era generation team that works with smartness, balancing hard work 
                to deliver the best results. We don't just build solutions - we build partnerships 
                with fresh perspectives and proven results. Your success is our priority.
              </p>
              <div className="space-y-4">
                {features.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-3"
                    data-testid={`feature-${index}`}
                  >
                    <CheckCircle className="text-accent flex-shrink-0" size={20} />
                    <span className="font-body">{feature}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1762784574847-16c5100cd1ff?crop=entropy&cs=srgb&fm=jpg&q=85"
                alt="Tech V3 Team"
                className="rounded-md shadow-lg w-full"
                data-testid="why-choose-image"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 md:px-12" data-testid="cta-section">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6" data-testid="cta-title">
              Ready to Get Started?
            </h2>
            <p className="text-base md:text-lg text-muted-foreground mb-8 font-body">
              Let's discuss how we can help transform your business with our IT solutions.
            </p>
            <Link to="/contact">
              <motion.button
                whileHover={{ y: -2 }}
                data-testid="cta-button"
                className="bg-accent text-white px-10 py-4 rounded-md font-medium text-lg shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Contact Us Today
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}