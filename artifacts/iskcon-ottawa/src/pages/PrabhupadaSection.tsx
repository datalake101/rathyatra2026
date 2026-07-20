import { useParams, Link } from "wouter";
import { ArrowLeft } from "lucide-react";

const SECTIONS: Record<string, { eyebrow: string; title: string; subtitle: string; body: string[] }> = {
  "his-life": {
    eyebrow: "Biography",
    title: "His Life",
    subtitle: "From a modest home in Calcutta to the centres of the Western world — the extraordinary journey of Srila Prabhupada.",
    body: [
      "Abhay Charan De was born on September 1, 1896, in Calcutta, India, into a Vaishnava family of the Suvarna-vanik community. From early childhood his parents nurtured in him a deep love for Lord Krishna. His father, Gour Mohan De, was a cloth merchant who kept a small Radha-Krishna altar at home and invited Vaishnava saints for regular readings and kirtana. The young Abhay would perform his own small Ratha Yatra with a miniature cart, and his father's dearest wish was that his son grow up to be a devotee of Radharani.",
      "In 1920 he graduated from Scottish Church College in Calcutta, but in protest of British rule he refused to accept his diploma. He married Radharani Datta and established a pharmacy business, eventually rising to manage a large chemical concern. Yet despite his worldly success, the teachings of his spiritual master, Srila Bhaktisiddhanta Sarasvati Thakura — whom he first met in 1922 — never left him. At their very first meeting, Bhaktisiddhanta told the young man: 'You are educated young men. Why don't you preach Lord Caitanya's message throughout the whole world?'",
      "For the next four decades, Abhay Charan de — who would later receive the sannyasa name A.C. Bhaktivedanta Swami — worked as a householder-devotee, wrote commentary and articles for Vaishnava publications, and prepared himself for the great mission his spiritual master had given him. In 1959 he took the renounced order of life and began translating the Srimad-Bhagavatam. In 1965, at the age of sixty-nine, he boarded a steamship called Jaladuta with forty rupees and his manuscripts.",
      "He arrived in New York on September 19, 1965, with nothing but the strength of his conviction and the blessings of the disciplic succession. Within two years he had founded the International Society for Krishna Consciousness, established temples across America, and set in motion a global movement that would reach every country on earth before his passing in 1977."
    ]
  },
  "his-mission": {
    eyebrow: "Purpose & Vision",
    title: "His Mission",
    subtitle: "To carry the message of Lord Caitanya to every town and village of the world — a task he undertook alone at the age of sixty-nine.",
    body: [
      "The mission of A.C. Bhaktivedanta Swami Prabhupada was given to him by his spiritual master, Srila Bhaktisiddhanta Sarasvati Thakura: to spread Krishna consciousness throughout the English-speaking world and beyond. This instruction shaped every decision of Prabhupada's adult life, from his early attempts at publishing to his remarkable ocean voyage in 1965.",
      "In 1966 he founded the International Society for Krishna Consciousness (ISKCON) in New York City, establishing its core principles: daily worship of the Deity, congregational chanting of the Hare Krishna mantra, distribution of prasadam (sanctified food), and systematic study of Vedic literature. These four pillars have remained the foundation of every ISKCON temple worldwide.",
      "Within eleven years of his arrival in the West, Prabhupada had established more than 108 temples across six continents, initiated over five thousand disciples, overseen the translation and publication of over seventy volumes of Vedic scripture, and created a self-sustaining spiritual community that operated farms, restaurants, schools, and cultural centres. The Bhaktivedanta Book Trust, founded in 1972, became the world's largest publisher of Vedic texts.",
      "Prabhupada's mission was not merely institutional — it was transformational. He demonstrated that the eternal principles of bhakti could be practised by anyone, anywhere, regardless of birth, nationality, or background. This universality is the living legacy of his mission and the reason ISKCON continues to grow in every corner of the world."
    ]
  },
  "his-books": {
    eyebrow: "Literary Legacy",
    title: "His Books",
    subtitle: "Over seventy volumes of Vedic scripture translated, commented upon, and made accessible to the modern world.",
    body: [
      "Srila Prabhupada's literary output is, by any measure, extraordinary. In just twelve years of active preaching in the West — years filled with travel, management of a growing institution, correspondence with thousands of disciples, and daily programmes — he translated and commented upon over seventy volumes of Sanskrit and Bengali Vedic literature. These works form the intellectual and spiritual foundation of ISKCON.",
      "His most celebrated translation, the Bhagavad-gita As It Is, presents Krishna's words with a rigorous fidelity to the Vaishnava tradition and Prabhupada's own extensive purports, drawing on a lifetime of study and realisation. The work has been translated into over sixty languages and has become one of the best-selling editions of the Gita in the world. His Srimad-Bhagavatam translation, which he began in India and continued until his last days, runs to thirty volumes and represents an unparalleled treasure of Vedic cosmology, philosophy, and devotional narrative.",
      "The Bhaktivedanta Book Trust, which he founded in 1972, continues to publish and distribute his works worldwide. Prabhupada himself considered book distribution to be the most important activity of his mission. 'If you love me,' he often told his disciples, 'distribute my books.' This instruction has guided the BBT and its network of distributors in placing tens of millions of volumes in the hands of seekers around the world.",
      "Beyond the major scripture translations, Prabhupada wrote extensively in more accessible formats: Raja-Vidya, The Nectar of Devotion, The Science of Self-Realization, Beyond Birth and Death, and dozens of other titles that introduce readers to bhakti philosophy at every level of understanding. Together, these works form a complete library for anyone seeking to understand the Vedic tradition in its fullness."
    ]
  },
  "his-disciples": {
    eyebrow: "Disciplic Community",
    title: "His Disciples",
    subtitle: "The pioneers who carried the flame — initiated devotees who built temples, translated texts, and spread kirtan to every corner of the world.",
    body: [
      "During his lifetime, Srila Prabhupada initiated over five thousand disciples from more than forty countries. This diverse community of men and women — many of whom came from backgrounds far removed from Vedic culture — became the primary vehicle for spreading Krishna consciousness in the West and eventually throughout the world.",
      "Among his earliest and most prominent disciples were those who formed the core of ISKCON in its first decade: Tamal Krishna Goswami, Jayadvaita Swami, Brahmananda Swami, Mukunda Goswami, Gurudas, and Yamuna Devi — each of whom established temples, led communities, and made significant individual contributions to the movement. Yamuna Devi, in particular, became renowned for her cooking (setting the standard for prasadam in ISKCON), her ecstatic kirtan, and her deep personal relationship with Prabhupada.",
      "Prabhupada was unusually accessible to his disciples. He gave personal letters of guidance in the thousands — it is estimated that he wrote over seven thousand letters between 1966 and 1977 — and maintained a style of leadership that was simultaneously authoritative and deeply caring. Many disciples describe the relationship with him as the most formative experience of their lives.",
      "Today, the second and third generations of initiated devotees carry forward the tradition. The Governing Body Commission (GBC), established by Prabhupada in 1970, oversees the management of ISKCON worldwide and ensures the integrity of the spiritual standards he established. The community of his disciples and their disciples — numbering in the hundreds of thousands — is the living continuation of his mission."
    ]
  },
  "his-travels": {
    eyebrow: "World Preaching",
    title: "His Travels",
    subtitle: "Circumambulating the globe fourteen times in eleven years — carrying the message of Krishna to every inhabited continent.",
    body: [
      "Between 1965 and 1977, Srila Prabhupada circumambulated the globe fourteen times. Beginning with his first crossing aboard the Jaladuta — a cargo steamship that carried him from Calcutta to New York in thirty-five days — he went on to visit every continent and establish Krishna consciousness in cities from Auckland to Nairobi, from London to Tokyo.",
      "His arrival in London in 1969 produced one of the most celebrated moments in ISKCON history. The Hare Krishna mantra, sung by a group of his disciples who had relocated from New York, reached the top of the British pop charts when the song was produced by George Harrison of The Beatles. Harrison's friendship with Prabhupada and his personal commitment to Krishna consciousness added a cultural dimension to the movement's reach that was unprecedented.",
      "Prabhupada visited India regularly, working to establish temples in the sacred cities of Vrindavana, Mayapur, and Bombay. The grand ISKCON temples in Mayapur (Sri Dham Mayapur, the global headquarters) and Vrindavana (the Krishna-Balarama Mandir) were both constructed under his direct supervision and remain centres of pilgrimage for hundreds of thousands of devotees each year.",
      "In each city he visited, Prabhupada established the same pattern: morning programmes, prasadam distribution, public kirtana, and engagement of local intellectuals and leaders in philosophical discussion. He met with Pope Paul VI, the Dalai Lama, Allen Ginsberg, and dozens of heads of state. His personal embodiment of the Vaishnava tradition — simultaneously scholarly, humble, joyful, and unyielding in principle — made him one of the most remarkable spiritual personalities of the twentieth century."
    ]
  },
  "guru-parampara": {
    eyebrow: "Disciplic Succession",
    title: "Guru-Parampara",
    subtitle: "The unbroken chain of teachers through whom the knowledge of the Absolute descends — from Krishna Himself to the present day.",
    body: [
      "The Vedic tradition teaches that transcendental knowledge cannot be understood by ordinary academic study alone — it must be received through a living chain of teachers, each of whom has realised the truth in their own heart and can transmit it to a qualified student. This chain of teachers is called the guru-parampara, or disciplic succession.",
      "In the Gaudiya Vaishnava tradition followed by ISKCON, the parampara is traced directly to Lord Sri Krishna, who spoke the Bhagavad-gita to His intimate friend Arjuna on the battlefield of Kurukshetra five thousand years ago. From Arjuna, the succession passes through a line of great sages and teachers — Brahma, Narada, Vyasa, Madhvacharya, and eventually to Srila Bhaktivinoda Thakura and Srila Bhaktisiddhanta Sarasvati Thakura, who was Prabhupada's own spiritual master.",
      "Prabhupada himself occupies a singular place in this succession. He is regarded by ISKCON as the founder-acharya — not merely a teacher within the tradition, but the individual through whom a previously India-bound tradition became a global spiritual movement. His translations, commentaries, and personal example are considered authoritative guides for all ISKCON practitioners.",
      "The principle of the parampara is not merely historical — it is living and practical. ISKCON's initiated devotees each receive a personal connection to this succession through initiation, accepting a spiritual name and the commitment to follow the principles that link them to the unbroken chain. In this way, each devotee participates in a lineage that stretches back to the very source of Vedic knowledge."
    ]
  },
  "teachings": {
    eyebrow: "Philosophy",
    title: "Teachings & Quotes",
    subtitle: "The essential philosophical instructions of Srila Prabhupada — on the soul, the Absolute Truth, devotional service, and the path of perfection.",
    body: [
      "Srila Prabhupada's philosophical teachings are systematic, comprehensive, and anchored in the authority of the Vedic scriptures. At their core is the understanding that every living being is an eternal spiritual soul (atma), temporarily housed in a material body, and that the ultimate goal of human life is to revive one's original, loving relationship with the Supreme Person, Sri Krishna.",
      "He taught that this revival is most effectively accomplished in the present age through the practice of bhakti-yoga — specifically through the chanting of the Hare Krishna maha-mantra. 'There is no other way, there is no other way, there is no other way,' he would say, quoting the Brhan-naradiya Purana, 'in this age of Kali, one must chant the holy name of the Lord.' This simplicity was not naiveté — it was grounded in a vast philosophical framework that he elaborated in his books and lectures.",
      "Among his most frequently cited teachings: that the human form of life is rare and precious, having evolved through 8.4 million species of life; that material happiness is temporary and ultimately unsatisfying; that one should hear from and serve a bona fide spiritual master; and that the highest form of love — pure, unconditional devotion to Krishna — is the birthright of every living being, regardless of their background.",
      "His direct quotes remain among the most widely cited in ISKCON: 'We are not these bodies.' 'A devotee does not pray to God for the removal of trouble; he simply endures it.' 'The more you become pure, the more you see the good in others.' 'Love means giving, not taking.' These simple formulations carry deep philosophical weight and have guided generations of practitioners in their daily lives."
    ]
  },
  "archive": {
    eyebrow: "Audio & Video",
    title: "Audio Archive",
    subtitle: "Thousands of hours of lectures, conversations, morning walks, and kirtanas — Prabhupada's voice preserved for all time.",
    body: [
      "One of the great gifts of the modern era to students of Srila Prabhupada is the extraordinary archive of recordings that preserves his voice across decades of lectures, conversations, morning walks, and kirtanas. The Bhaktivedanta Archives, maintained by ISKCON, holds over five thousand hours of audio and several hundred hours of video — representing perhaps the most complete recorded legacy of any Vedic teacher in history.",
      "His lectures on the Srimad-Bhagavatam, the Bhagavad-gita, and the Chaitanya-charitamrita form the largest portion of the archive. Recorded in temple programmes, university halls, living rooms, and airports around the world between 1965 and 1977, they reveal a teacher who was simultaneously rigorous and accessible, deeply learned and warmly human. His manner of teaching — taking a Sanskrit verse, translating it, and then opening it up with story, analogy, and direct challenge — set the template for ISKCON's own teaching tradition.",
      "The morning walk conversations are particularly beloved. Every day for years, Prabhupada would walk in a park or along a beach, accompanied by senior disciples, and speak freely about philosophy, science, politics, art, and life. These conversations — recorded as they happened — reveal the full range of his intellect and personality. He could discuss quantum physics, cite Shakespeare, dismantle an argument, and make a pun, all within the same five minutes.",
      "Access to these recordings has never been easier. The Prabhupada.com archive and the Vedabase platform provide free access to the full corpus of audio and transcripts. For any devotee or student wishing to deepen their understanding of Vaishnava philosophy, there is no substitute for hearing Prabhupada directly in his own voice."
    ]
  },
  "letters": {
    eyebrow: "Personal Correspondence",
    title: "Correspondence",
    subtitle: "Over seven thousand letters of personal guidance — Prabhupada as spiritual counsellor, administrator, and friend.",
    body: [
      "Between 1947 and 1977, Srila Prabhupada wrote over seven thousand personal letters. The earlier letters, written before the founding of ISKCON, were addressed to Vaishnava scholars, potential supporters, and officials of various institutions. After 1966, the vast majority were addressed to his own disciples — answering their philosophical questions, guiding their practice, managing the expanding organisation, resolving disputes, and offering the kind of personal spiritual counsel that a loving father gives to his children.",
      "These letters are a treasury. Unlike his formal lectures and books, the correspondence shows Prabhupada in direct personal contact with individuals at every stage of spiritual life. He could be tender and encouraging with a new devotee struggling with the basic practices; he could be frank and demanding with a senior leader who was slipping in his standards; he could be warm and witty with a disciple he trusted deeply. The full spectrum of his personality — not just the philosophical teacher but the man — is visible in these letters.",
      "Many of the letters have been published in volumes titled 'Letters from Srila Prabhupada' and are also available in full through the Vedabase. Scholars of the Hare Krishna movement have drawn on them extensively in understanding how ISKCON developed its institutions, its theology, and its culture during the formative years. For practitioners, they remain a living source of guidance on virtually every aspect of devotional life.",
      "Reading even a small selection of these letters leaves an impression that is difficult to describe: one encounters a person of extraordinary breadth, depth, and warmth, who managed the complexities of building a global religious institution while never losing sight of the individual soul before him. The correspondence is, in this sense, one of the most intimate windows into the character of the founder-acharya."
    ]
  },
};

export default function PrabhupadaSection() {
  const { section } = useParams<{ section: string }>();
  const data = SECTIONS[section ?? ""];
  
  if (!data) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground font-sans font-light text-lg">Section not found.</p>
          <Link href="/prabhupada" className="text-primary text-sm tracking-widest uppercase mt-4 inline-block">← Back to Prabhupada</Link>
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-16 pt-20 pb-32">
        {/* Back link */}
        <Link href="/prabhupada" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors duration-500 font-sans font-light text-[13px] tracking-widest uppercase mb-16">
          <ArrowLeft className="w-4 h-4" /> Prabhupada
        </Link>
        
        {/* Eyebrow */}
        <div className="flex items-center gap-4 mb-8">
          <div className="w-10 h-[1px] bg-primary" />
          <span className="font-sans font-light text-[11px] tracking-[0.3em] uppercase text-primary">{data.eyebrow}</span>
        </div>
        
        {/* Title */}
        <h1 className="font-display text-6xl md:text-8xl font-light text-foreground mb-6 leading-[0.95]">{data.title}</h1>
        
        {/* Subtitle */}
        <p className="font-sans font-light text-lg text-muted-foreground max-w-2xl mb-20 leading-relaxed">{data.subtitle}</p>
        
        {/* Gold rule */}
        <div className="w-16 h-[1px] bg-primary mb-20" />
        
        {/* Body */}
        <div className="max-w-3xl space-y-8">
          {data.body.map((para, i) => (
            <p key={i} className="font-sans font-light text-base leading-[1.9] text-foreground/80">{para}</p>
          ))}
        </div>
      </div>
    </div>
  );
}
