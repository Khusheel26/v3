import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const allServices = [
  {
    id: 'website-development',
    title: 'Website Development',
    description: 'Custom websites that convert visitors into customers. From simple landing pages to complex web applications.',
    image: 'https://images.unsplash.com/photo-1632893037506-aac33bf18107?crop=entropy&cs=srgb&fm=jpg&q=85',
    path: '/services/website-development',
  },
  {
    id: 'ai-automation',
    title: 'AI Automation',
    description: 'Intelligent solutions to streamline your workflow and boost productivity with cutting-edge AI technology.',
    image: 'https://images.unsplash.com/photo-1675044794023-2c70962f4899?crop=entropy&cs=srgb&fm=jpg&q=85',
    path: '/services/ai-automation',
  },
  {
    id: 'full-stack',
    title: 'Full Stack Applications',
    description: 'Complete end-to-end application development from frontend to backend and database.',
    image: 'https://images.unsplash.com/photo-1710343320648-1aeffd9ccf80?crop=entropy&cs=srgb&fm=jpg&q=85',
    path: '/services/full-stack',
  },
  {
    id: 'cloud-support',
    title: 'Cloud Support',
    description: 'Scalable cloud infrastructure and ongoing support to keep your applications running smoothly.',
    image: 'https://images.unsplash.com/photo-1633412802994-5c058f151b66?crop=entropy&cs=srgb&fm=jpg&q=85',
    path: '/services/cloud-support',
  },
];

export default function Services() {
  return (
    <div className="min-h-screen pt-20" data-testid="services-page">
      {/* Hero Section */}
      <section className="py-24 px-6 md:px-12 bg-gradient-to-br from-accent/5 to-transparent" data-testid="services-hero">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6" data-testid="services-hero-title">
              Our Services
            </h1>
            <p className="text-base md:text-lg text-muted-foreground max-w-3xl mx-auto font-body">
              Whatever you need - whether it's a website, AI automation, full-stack applications,
              or cloud support - come to us. We're your one-stop solution for all IT needs.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 px-6 md:px-12" data-testid="services-list">
        <div className="max-w-7xl mx-auto space-y-12">
          {allServices.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Link to={service.path}>
                <div
                  data-testid={`service-item-${service.id}`}
                  className={`group bg-white border border-border rounded-md overflow-hidden hover:border-accent/50 hover:shadow-lg transition-all duration-300 ${
                    index % 2 === 0 ? '' : 'md:flex-row-reverse'
                  }`}
                >
                  <div className={`grid md:grid-cols-2 gap-0`}>
                    <div className={`p-8 md:p-12 flex flex-col justify-center ${index % 2 === 0 ? '' : 'md:order-2'}`}>
                      <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4 group-hover:text-accent transition-colors" data-testid={`service-title-${service.id}`}>
                        {service.title}
                      </h2>
                      <p className="text-muted-foreground font-body mb-6">
                        {service.description}
                      </p>
                      <div className="flex items-center text-accent font-medium group-hover:gap-2 transition-all">
                        Learn more
                        <ArrowRight size={18} className="ml-1 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                    <div className={`relative h-64 md:h-auto ${index % 2 === 0 ? '' : 'md:order-1'}`}>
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
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 md:px-12 bg-secondary/30" data-testid="services-cta">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6" data-testid="cta-title">
              Not Sure Which Service You Need?
            </h2>
            <p className="text-base md:text-lg text-muted-foreground mb-8 font-body">
              Let's have a conversation about your needs and find the perfect solution together.
            </p>
            <Link to="/contact">
              <button data-testid="cta-button" className="bg-accent text-white px-10 py-4 rounded-md font-medium text-lg shadow-lg hover:-translate-y-0.5 hover:shadow-xl transition-all duration-300">
                Contact Us Today
              </button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}