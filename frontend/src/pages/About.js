import { motion } from 'framer-motion';
import { Target, Users, Award, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';

const values = [
  {
    icon: Target,
    title: 'Client-Focused',
    description: 'Your success is our priority. We work closely with you to understand your needs and deliver solutions that exceed expectations.',
  },
  {
    icon: Users,
    title: 'Smart Team',
    description: 'A new-era generation team that combines smartness with hard work to deliver exceptional results every time.',
  },
  {
    icon: Award,
    title: 'Quality Driven',
    description: 'We maintain the highest standards in every aspect of our work, from code quality to customer service.',
  },
  {
    icon: TrendingUp,
    title: 'Innovation',
    description: 'We stay ahead of technology trends to bring you cutting-edge solutions that give you a competitive advantage.',
  },
];

const stats = [
  { number: '1', label: 'Year Strong' },
  { number: '5+', label: 'Projects Delivered' },
  { number: '3+', label: 'Happy Clients' },
  { number: '24/7', label: 'Support Available' },
];

export default function About() {
  return (
    <div className="min-h-screen pt-20" data-testid="about-page">
      {/* Hero Section */}
      <section className="py-24 px-6 md:px-12 bg-gradient-to-br from-accent/5 to-transparent" data-testid="about-hero">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
          >
            <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6" data-testid="about-title">
                About Tech V3
              </h1>
              <p className="text-base md:text-lg text-muted-foreground mb-6 font-body">
                We are a new-era generation team that works with smartness, balancing hard work 
                to deliver complete solutions with the best results. From small startups to large 
                enterprises, we provide comprehensive IT solutions tailored to your unique needs.
              </p>
              <p className="text-base md:text-lg text-muted-foreground mb-8 font-body">
                Whatever you want - whether it's outsourcing your entire tech stack or getting help
                with a specific project - come to us. Fresh perspectives, modern approaches, and 
                proven results - that's the Tech V3 way.
              </p>
              <Link to="/contact">
                <button data-testid="about-cta" className="bg-accent text-white px-8 py-3.5 rounded-md font-medium shadow-lg hover:-translate-y-0.5 hover:shadow-xl transition-all duration-300">
                  Work With Us
                </button>
              </Link>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1762784574847-16c5100cd1ff?crop=entropy&cs=srgb&fm=jpg&q=85"
                alt="Tech V3 Team"
                className="rounded-md shadow-2xl"
                data-testid="about-hero-image"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-6 md:px-12 bg-primary text-primary-foreground" data-testid="stats-section">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
                data-testid={`stat-${index}`}
              >
                <div className="text-4xl md:text-5xl font-heading font-bold text-accent mb-2">
                  {stat.number}
                </div>
                <div className="text-sm md:text-base font-body text-primary-foreground/80">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 px-6 md:px-12" data-testid="values-section">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4" data-testid="values-title">
              Our Values
            </h2>
            <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto font-body">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white border border-border rounded-md p-8 hover:border-accent/50 hover:shadow-md transition-all duration-300"
                  data-testid={`value-card-${index}`}
                >
                  <div className="w-12 h-12 bg-accent/10 rounded-md flex items-center justify-center mb-4">
                    <Icon className="text-accent" size={24} />
                  </div>
                  <h3 className="text-xl font-heading font-semibold mb-2">{value.title}</h3>
                  <p className="text-muted-foreground font-body">{value.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 md:px-12 bg-secondary/30" data-testid="about-cta-section">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6" data-testid="cta-title">
              Ready to Start Your Project?
            </h2>
            <p className="text-base md:text-lg text-muted-foreground mb-8 font-body">
              Let's discuss how Tech V3 can help transform your business.
            </p>
            <Link to="/contact">
              <button data-testid="cta-button" className="bg-accent text-white px-10 py-4 rounded-md font-medium text-lg shadow-lg hover:-translate-y-0.5 hover:shadow-xl transition-all duration-300">
                Get in Touch
              </button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}