import React from 'react';
import { motion } from 'framer-motion';
import { GalleryItem } from '../hooks/useGallery';

export interface Verse {
  sanskrit: string;
  translation: string;
  citation: string;
}

export const GITA_VERSES: Verse[] = [
  {
    sanskrit: "sarva-dharmān parityajya mām ekaṁ śaraṇaṁ vraja / ahaṁ tvāṁ sarva-pāpebhyo mokṣayiṣyāmi mā śucaḥ",
    translation: "Abandon all varieties of religion and just surrender unto Me. I shall deliver you from all sinful reactions. Do not fear.",
    citation: "Bhagavad Gita 18.66"
  },
  {
    sanskrit: "man-manā bhava mad-bhakto mad-yājī māṁ namaskuru",
    translation: "Always think of Me, become My devotee, worship Me and offer your homage unto Me.",
    citation: "Bhagavad Gita 9.34"
  },
  {
    sanskrit: "yad yad ācarati śreṣṭhas tat tad evetaro janaḥ",
    translation: "Whatever action a great man performs, common men follow.",
    citation: "Bhagavad Gita 3.21"
  },
  {
    sanskrit: "ahaṁ sarvasya prabhavo mattaḥ sarvaṁ pravartate",
    translation: "I am the source of all spiritual and material worlds. Everything emanates from Me.",
    citation: "Bhagavad Gita 10.8"
  },
  {
    sanskrit: "yoga-sthaḥ kuru karmāṇi saṅgaṁ tyaktvā dhanañjaya",
    translation: "Be steadfast in yoga, O Arjuna. Perform your duty and abandon all attachment.",
    citation: "Bhagavad Gita 2.48"
  },
  {
    sanskrit: "patraṁ puṣpaṁ phalaṁ toyaṁ yo me bhaktyā prayacchati",
    translation: "If one offers Me with love and devotion a leaf, a flower, a fruit, or water, I will accept it.",
    citation: "Bhagavad Gita 9.26"
  },
  {
    sanskrit: "ye yathā māṁ prapadyante tāṁs tathaiva bhajāmy aham",
    translation: "As all surrender unto Me, I reward them accordingly.",
    citation: "Bhagavad Gita 4.11"
  },
  {
    sanskrit: "suhṛdaṁ sarva-bhūtānāṁ jñātvā māṁ śāntim ṛcchati",
    translation: "Knowing Me as the friend of all living entities, one attains peace.",
    citation: "Bhagavad Gita 5.29"
  }
];

export function VerseCard({ verse }: { verse: Verse }) {
  return (
    <div className="w-full py-24 md:py-32 px-6 md:px-[15vw] flex justify-center bg-card">
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="max-w-4xl text-center flex flex-col items-center"
      >
        <div className="w-[60px] h-[1px] bg-primary mb-12" />
        
        <p className="font-display italic text-2xl md:text-[2.5rem] leading-[1.5] text-foreground mb-8 text-balance">
          {verse.sanskrit}
        </p>
        
        <p className="font-sans text-lg md:text-[1.1rem] leading-relaxed text-secondary font-light max-w-2xl mb-8">
          {verse.translation}
        </p>
        
        <p className="font-sans text-xs tracking-[0.2em] text-primary uppercase font-medium">
          — {verse.citation}
        </p>
      </motion.div>
    </div>
  );
}
