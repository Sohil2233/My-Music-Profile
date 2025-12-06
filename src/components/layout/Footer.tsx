import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Youtube, 
  Instagram, 
  Mail
} from 'lucide-react';
import { artistInfo } from '@/data/musicData';

const socialLinks = [
  { icon: Youtube, href: artistInfo.socialLinks.youtube, label: 'YouTube' },
  { icon: Instagram, href: artistInfo.socialLinks.instagram, label: 'Instagram' },
];

const footerLinks = [
  { href: '/', label: 'Home' },
  { href: '/releases', label: 'Releases' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export function Footer() {
  return (
    <footer className="bg-surface-overlay border-t border-border">
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="inline-block">
              <span className="text-3xl font-display font-bold text-gradient-gold">
                SOUL
              </span>
            </Link>
            <p className="text-muted-foreground text-sm max-w-xs">
              {artistInfo.tagline}. Experience music that speaks to your soul.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-display font-semibold text-foreground">Quick Links</h4>
            <nav className="flex flex-col gap-2">
              {footerLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Social & Newsletter */}
          <div className="space-y-4">
            <h4 className="font-display font-semibold text-foreground">Connect</h4>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-secondary/80 transition-colors"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
            <a
              href={`mailto:${artistInfo.socialLinks.email}`}
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              <Mail className="w-4 h-4" />
              {artistInfo.socialLinks.email}
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-border">
          <p className="text-center text-sm text-muted-foreground">
            © {new Date().getFullYear()} SOUL. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
