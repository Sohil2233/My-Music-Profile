import { motion } from 'framer-motion';
import { Layout } from '@/components/layout/Layout';
import { artistInfo } from '@/data/musicData';
import { Youtube, Instagram } from 'lucide-react';

const socialLinks = [
  { icon: Youtube, href: artistInfo.socialLinks.youtube, label: 'YouTube' },
  { icon: Instagram, href: artistInfo.socialLinks.instagram, label: 'Instagram' },
];

const About = () => {
  return (
    <Layout>
      <section className="pt-28 md:pt-36 pb-16 md:pb-24">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center mb-16"
            >
              <h1 className="text-4xl md:text-6xl font-display font-bold text-foreground mb-4">
                Meet <span className="text-gradient-gold">SOUL</span>
              </h1>
              <p className="text-lg text-muted-foreground">
                {artistInfo.tagline}
              </p>
             
            </motion.div>

            {/* Main Content */}
            <div className="grid md:grid-cols-2 gap-12 items-center">
              {/* Image */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <div className="relative">
                  <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-elevated">
                    <img
                      src="https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80"
                      alt="SOUL"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
                  </div>
                  
                  {/* Decorative elements */}
                  <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-gradient-gold rounded-full opacity-20 blur-2xl" />
                  <div className="absolute -top-4 -left-4 w-24 h-24 bg-primary rounded-full opacity-10 blur-xl" />
                </div>
              </motion.div>

              {/* Bio */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="space-y-6"
              >
                <div className="prose prose-invert max-w-none">
                  {artistInfo.bio.split('\n\n').map((paragraph, index) => (
                    <p key={index} className="text-muted-foreground leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </div>

                {/* Social Links */}
                <div className="pt-6">
                  <h3 className="text-sm font-medium text-foreground uppercase tracking-wider mb-4">
                    Follow SOUL
                  </h3>
                  <div className="flex gap-3">
                    {socialLinks.map((social) => (
                      <motion.a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-secondary/80 transition-colors"
                        aria-label={social.label}
                      >
                        <social.icon className="w-5 h-5" />
                      </motion.a>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-6"
            >
              {[
                { label: 'Tracks Released', value: '25+' },
                { label: 'Albums', value: '2' },
                { label: 'EPs', value: '1' },
                { label: 'Years Active', value: '3+' },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="text-center p-6 rounded-xl bg-card border border-border"
                >
                  <p className="text-3xl md:text-4xl font-display font-bold text-gradient-gold mb-2">
                    {stat.value}
                  </p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
