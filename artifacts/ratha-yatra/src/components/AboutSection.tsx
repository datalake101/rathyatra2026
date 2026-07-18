import React from 'react';
import { motion } from 'framer-motion';

export function AboutSection() {
  return (
    <section id="about" className="w-full py-24 md:py-40 bg-card px-6 relative overflow-hidden">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-20 md:mb-32">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display italic text-5xl md:text-7xl text-foreground"
          >
            About Ratha Yatra
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="flex flex-col space-y-12"
          >
            <div>
              <h3 className="font-serif text-2xl text-foreground mb-6">The Ancient Tradition</h3>
              <p className="font-sans text-secondary leading-relaxed text-lg font-light">
                Originating millennia ago in the sacred city of Jagannath Puri, India, the Ratha Yatra (Festival of Chariots) is one of the world's oldest and largest spiritual festivals. It commemorates the journey of Lord Jagannath, along with His siblings Lord Baladeva and Goddess Subhadra, emerging from Their temple to grace the streets and bestow Their merciful glance upon everyone, regardless of caste, creed, or background.
              </p>
            </div>

            <div className="py-8 border-y border-border/60">
              <p className="font-display italic text-2xl md:text-3xl text-primary leading-relaxed text-center">
                "Here, the Lord Himself steps out to embrace the world."
              </p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="flex flex-col space-y-12"
          >
            <div>
              <h3 className="font-serif text-2xl text-foreground mb-6">Ottawa's Celebration</h3>
              <p className="font-sans text-secondary leading-relaxed text-lg font-light">
                In the heart of Canada's capital, ISKCON Ottawa hosts this magnificent festival of joy. The vibrant procession winds its way through the historic streets near Parliament Hill, transforming the urban landscape into a flowing river of devotion, colorful silks, and melodious kirtan. It is a day where the city's diverse communities unite in a shared experience of transcendence and cultural celebration.
              </p>
            </div>

            <div>
              <h3 className="font-serif text-2xl text-foreground mb-6">The Significance</h3>
              <p className="font-sans text-secondary leading-relaxed text-lg font-light">
                To pull the ropes of the chariot is to draw the Lord into one's own heart. The festival represents the ultimate spiritual democracy—there are no barriers. The joy experienced through the chanting, the dancing, and the partaking of sanctified food (prasadam) is a glimpse into the eternal bliss of the soul.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
