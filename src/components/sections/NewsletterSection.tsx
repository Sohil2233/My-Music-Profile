import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, ArrowRight, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';

export function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email) return;

    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setIsLoading(false);
    setIsSubmitted(true);
    setEmail('');
    
    toast({
      title: 'Welcome to the family!',
      description: 'You\'ll be the first to know about new releases.',
    });
  };

  return (
    <section className="py-16 md:py-24 bg-gradient-card">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto text-center"
        >
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 mb-6">
            <Mail className="h-6 w-6 text-primary" />
          </div>
          
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
            Stay Connected
          </h2>
          
          <p className="text-muted-foreground mb-8 max-w-md mx-auto">
            Subscribe to get exclusive updates on new music, behind-the-scenes content, and early access to releases.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <div className="relative flex-1">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-12 pl-4 pr-4 bg-background border-border focus:border-primary"
                disabled={isSubmitted}
              />
            </div>
            
            <Button
              type="submit"
              disabled={isLoading || isSubmitted}
              className="h-12 px-6 bg-gradient-gold hover:opacity-90 text-primary-foreground gap-2"
            >
              {isSubmitted ? (
                <>
                  <Check className="h-4 w-4" />
                  Subscribed
                </>
              ) : isLoading ? (
                'Subscribing...'
              ) : (
                <>
                  Subscribe
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </Button>
          </form>

          <p className="mt-4 text-xs text-muted-foreground">
            No spam. Unsubscribe anytime.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
