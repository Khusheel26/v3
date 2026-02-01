import { Link } from 'react-router-dom';
import { Mail, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground" data-testid="footer">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <h3 className="text-2xl font-heading font-bold mb-4" data-testid="footer-logo">
              Tech <span className="text-accent">V3</span>
            </h3>
            <p className="text-primary-foreground/80 font-body text-sm">
              Your trusted IT solutions partner for digital transformation.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading font-semibold mb-4" data-testid="footer-services-title">Services</h4>
            <ul className="space-y-2 font-body text-sm">
              <li>
                <Link to="/services/website-development" className="text-primary-foreground/80 hover:text-accent transition-colors" data-testid="footer-service-web">
                  Website Development
                </Link>
              </li>
              <li>
                <Link to="/services/ai-automation" className="text-primary-foreground/80 hover:text-accent transition-colors" data-testid="footer-service-ai">
                  AI Automation
                </Link>
              </li>
              <li>
                <Link to="/services/full-stack" className="text-primary-foreground/80 hover:text-accent transition-colors" data-testid="footer-service-fullstack">
                  Full Stack Applications
                </Link>
              </li>
              <li>
                <Link to="/services/cloud-support" className="text-primary-foreground/80 hover:text-accent transition-colors" data-testid="footer-service-cloud">
                  Cloud Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold mb-4" data-testid="footer-links-title">Quick Links</h4>
            <ul className="space-y-2 font-body text-sm">
              <li>
                <Link to="/" className="text-primary-foreground/80 hover:text-accent transition-colors" data-testid="footer-link-home">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-primary-foreground/80 hover:text-accent transition-colors" data-testid="footer-link-about">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-primary-foreground/80 hover:text-accent transition-colors" data-testid="footer-link-contact">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-semibold mb-4" data-testid="footer-contact-title">Contact Us</h4>
            <ul className="space-y-3 font-body text-sm">
              <li className="flex items-center gap-2">
                <Mail size={16} className="text-accent" />
                <a href="mailto:info4techv3@gmail.com" className="text-primary-foreground/80 hover:text-accent transition-colors" data-testid="footer-email">
                  info4techv3@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-12 pt-8 text-center">
          <p className="text-primary-foreground/60 font-body text-sm" data-testid="footer-copyright">
            © 2024 Tech V3. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}