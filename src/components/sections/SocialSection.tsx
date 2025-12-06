import { motion } from 'framer-motion';
import { Youtube, Instagram } from 'lucide-react';
import { artistInfo } from '@/data/musicData';

const socials = [
  {
    name: 'YouTube',
    icon: Youtube,
    href: artistInfo.socialLinks.youtube,
    color: 'hover:bg-[#FF0000]/10 hover:text-[#FF0000] hover:border-[#FF0000]/30',
    description: 'Watch music videos',
  },
  {
    name: 'Instagram',
    icon: Instagram,
    href: artistInfo.socialLinks.instagram,
    color: 'hover:bg-[#E4405F]/10 hover:text-[#E4405F] hover:border-[#E4405F]/30',
    description: 'Behind the scenes',
  },
];

export function SocialSection() {
  return (
    <section className="py-16 md:py-24">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
            Connect With Me
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            Follow along for new music, exclusive content, and live updates
          </p>
        </motion.div>

        <div className="flex justify-center gap-4 max-w-3xl mx-auto">
          {socials.map((social, index) => (
            <motion.a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ y: -4 }}
              className={`flex flex-col items-center gap-3 p-6 rounded-2xl border border-border bg-card transition-all duration-300 ${social.color}`}
            >
              <social.icon className="h-8 w-8" />
              <div className="text-center">
                <p className="font-medium text-foreground">{social.name}</p>
                <p className="text-xs text-muted-foreground mt-1">{social.description}</p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
