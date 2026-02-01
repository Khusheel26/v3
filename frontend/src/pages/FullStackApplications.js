import { motion } from 'framer-motion';
import { Layers, Database, Server, Shield, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const features = [
  {
    icon: Layers,
    title: 'Full-Stack Expertise',
    description: 'Frontend, backend, and database - we handle it all',
  },
  {
    icon: Database,
    title: 'Database Design',
    description: 'Robust, scalable database architecture for your data',
  },
  {
    icon: Server,
    title: 'API Development',
    description: 'RESTful APIs and integrations for seamless connectivity',
  },
  {
    icon: Shield,
    title: 'Security First',
    description: 'Built with security best practices from the ground up',
  },
];

const technologies = [
  'React, Vue.js, Angular',
  'Node.js, Python, Java',
  'MongoDB, PostgreSQL, MySQL',
  'AWS, Azure, Google Cloud',
  'Docker, Kubernetes',
  'RESTful APIs, GraphQL',
];

export default function FullStackApplications() {
  return (
    <div className="min-h-screen pt-20" data-testid="fullstack-page">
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
                Full Stack Applications
              </h1>
              <p className="text-base md:text-lg text-muted-foreground mb-8 font-body">
                Need a complete full-stack application? We build powerful, scalable applications
                that handle everything from user interfaces to complex backend logic. Whether it's
                a web app, mobile app, or enterprise solution - we can do it for you.
              </p>
              <Link to="/contact">
                <button data-testid="service-cta" className="bg-accent text-white px-8 py-3.5 rounded-md font-medium shadow-lg hover:-translate-y-0.5 hover:shadow-xl transition-all duration-300">
                  Build Your Application
                </button>
              </Link>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1710343320648-1aeffd9ccf80?crop=entropy&cs=srgb&fm=jpg&q=85"
                alt="Full Stack Development"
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
            Comprehensive Development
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

      {/* Technologies Section */}
      <section className="py-24 px-6 md:px-12 bg-secondary/30" data-testid="tech-section">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-12 text-center" data-testid="tech-title">
            Technologies We Use
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {technologies.map((tech, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start gap-3"
                data-testid={`tech-${index}`}
              >
                <CheckCircle className="text-accent flex-shrink-0 mt-1" size={20} />
                <span className="font-body">{tech}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 md:px-12" data-testid="service-cta-section">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6" data-testid="cta-title">
            Let's Build Something Great
          </h2>
          <p className="text-base md:text-lg text-muted-foreground mb-8 font-body">
            From concept to deployment, we'll be with you every step of the way.
          </p>
          <Link to="/contact">
            <button data-testid="final-cta" className="bg-accent text-white px-10 py-4 rounded-md font-medium text-lg shadow-lg hover:-translate-y-0.5 hover:shadow-xl transition-all duration-300">
              Start Your Project
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
}