import { motion } from 'framer-motion';
import { Brain, Zap, TrendingUp, Target, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const features = [
  {
    icon: Brain,
    title: 'Smart Automation',
    description: 'Leverage AI to automate repetitive tasks and boost productivity',
  },
  {
    icon: Zap,
    title: 'Workflow Optimization',
    description: 'Streamline your processes with intelligent automation solutions',
  },
  {
    icon: TrendingUp,
    title: 'Data Insights',
    description: 'Make data-driven decisions with AI-powered analytics',
  },
  {
    icon: Target,
    title: 'Custom Solutions',
    description: 'Tailored AI solutions designed for your specific business needs',
  },
];

const useCases = [
  'Customer service chatbots',
  'Document processing automation',
  'Email and communication automation',
  'Data analysis and reporting',
  'Inventory management',
  'Predictive analytics',
];

export default function AIAutomation() {
  return (
    <div className="min-h-screen pt-20" data-testid="ai-automation-page">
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
                AI Automation
              </h1>
              <p className="text-base md:text-lg text-muted-foreground mb-8 font-body">
                Want some AI automation to save time and resources? We help businesses implement
                intelligent automation solutions that reduce manual work, minimize errors, and
                maximize efficiency. Let AI handle the routine while you focus on growth.
              </p>
              <Link to="/contact">
                <button data-testid="service-cta" className="bg-accent text-white px-8 py-3.5 rounded-md font-medium shadow-lg hover:-translate-y-0.5 hover:shadow-xl transition-all duration-300">
                  Automate Your Workflow
                </button>
              </Link>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1675044794023-2c70962f4899?crop=entropy&cs=srgb&fm=jpg&q=85"
                alt="AI Automation"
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
            AI-Powered Solutions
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

      {/* Use Cases Section */}
      <section className="py-24 px-6 md:px-12 bg-secondary/30" data-testid="usecases-section">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-12 text-center" data-testid="usecases-title">
            What We Can Automate
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {useCases.map((useCase, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start gap-3"
                data-testid={`usecase-${index}`}
              >
                <CheckCircle className="text-accent flex-shrink-0 mt-1" size={20} />
                <span className="font-body">{useCase}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 md:px-12" data-testid="service-cta-section">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6" data-testid="cta-title">
            Ready to Embrace AI?
          </h2>
          <p className="text-base md:text-lg text-muted-foreground mb-8 font-body">
            Transform your business with intelligent automation. Let's discuss your needs.
          </p>
          <Link to="/contact">
            <button data-testid="final-cta" className="bg-accent text-white px-10 py-4 rounded-md font-medium text-lg shadow-lg hover:-translate-y-0.5 hover:shadow-xl transition-all duration-300">
              Schedule a Consultation
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
}