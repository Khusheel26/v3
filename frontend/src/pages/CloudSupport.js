import { motion } from 'framer-motion';
import { Cloud, Lock, TrendingUp, Globe, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const features = [
  {
    icon: Cloud,
    title: 'Cloud Infrastructure',
    description: 'Scalable cloud solutions that grow with your business',
  },
  {
    icon: Lock,
    title: 'Security & Compliance',
    description: 'Enterprise-grade security and compliance standards',
  },
  {
    icon: TrendingUp,
    title: 'Performance Optimization',
    description: 'Maximize uptime and minimize latency for better user experience',
  },
  {
    icon: Globe,
    title: 'Global Deployment',
    description: 'Deploy applications globally with CDN and edge computing',
  },
];

const services = [
  'Cloud migration and strategy',
  'Infrastructure as Code (IaC)',
  'DevOps and CI/CD pipelines',
  'Monitoring and alerting',
  'Backup and disaster recovery',
  'Cost optimization',
];

export default function CloudSupport() {
  return (
    <div className="min-h-screen pt-20" data-testid="cloud-support-page">
      {/* Hero Section */}
      <section className="py-24 px-6 md:px-12 bg-gradient-to-br from-accent/5 to-transparent" data-testid="service-hero">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
          >
            <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6" data-testid="service-title">
                Cloud Support
              </h1>
              <p className="text-base md:text-lg text-muted-foreground mb-8 font-body">
                Need cloud support? We can be here for you. From cloud migration to ongoing
                infrastructure management, we provide comprehensive cloud solutions that ensure
                your applications run smoothly, scale effortlessly, and remain secure.
              </p>
              <Link to="/contact">
                <button data-testid="service-cta" className="bg-accent text-white px-8 py-3.5 rounded-md font-medium shadow-lg hover:-translate-y-0.5 hover:shadow-xl transition-all duration-300">
                  Get Cloud Support
                </button>
              </Link>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1633412802994-5c058f151b66?crop=entropy&cs=srgb&fm=jpg&q=85"
                alt="Cloud Support"
                className="rounded-md shadow-2xl"
                data-testid="service-hero-image"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 px-6 md:px-12" data-testid="features-section">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-12 text-center" data-testid="features-title">
            Cloud Excellence
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white border border-border rounded-md p-8 hover:border-accent/50 hover:shadow-md transition-all duration-300"
                  data-testid={`feature-card-${index}`}
                >
                  <div className="w-12 h-12 bg-accent/10 rounded-md flex items-center justify-center mb-4">
                    <Icon className="text-accent" size={24} />
                  </div>
                  <h3 className="text-xl font-heading font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground font-body">{feature.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 px-6 md:px-12 bg-secondary/30" data-testid="services-section">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-12 text-center" data-testid="services-title">
            Our Cloud Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start gap-3"
                data-testid={`service-${index}`}
              >
                <CheckCircle className="text-accent flex-shrink-0 mt-1" size={20} />
                <span className="font-body">{service}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 md:px-12" data-testid="service-cta-section">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6" data-testid="cta-title">
            Move to the Cloud with Confidence
          </h2>
          <p className="text-base md:text-lg text-muted-foreground mb-8 font-body">
            Let our cloud experts guide your journey. Contact us for a free consultation.
          </p>
          <Link to="/contact">
            <button data-testid="final-cta" className="bg-accent text-white px-10 py-4 rounded-md font-medium text-lg shadow-lg hover:-translate-y-0.5 hover:shadow-xl transition-all duration-300">
              Talk to an Expert
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
}