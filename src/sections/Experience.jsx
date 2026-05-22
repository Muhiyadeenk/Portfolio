import { motion } from 'framer-motion';

const journeyData = [
  {
    year: '2023 - Present',
    role: 'Full Stack Developer',
    company: 'Tech Innovators Inc.',
    description: 'Spearheading the development of scalable web applications using React and Django. Implemented real-time features and optimized database queries reducing load times by 40%.',
  },
  {
    year: '2021 - 2023',
    role: 'Frontend Developer',
    company: 'Creative Digital Agency',
    description: 'Crafted award-winning user interfaces. Led the transition to modern React frameworks and introduced advanced animations using Framer Motion and GSAP.',
  },
  {
    year: '2019 - 2021',
    role: 'Backend Engineer',
    company: 'DataFlow Systems',
    description: 'Designed and built robust RESTful APIs using Python and Django REST Framework. Managed PostgreSQL databases and integrated third-party services.',
  },
];

export default function Experience() {
  return (
    <section id="experience" className="relative w-full py-12 md:py-24 bg-background z-10 overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-primary">
            Professional Journey
          </h2>
        </motion.div>

        <div className="relative">
          {/* Animated Vertical Line */}
          <motion.div 
            initial={{ height: 0 }}
            whileInView={{ height: '100%' }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute left-8 md:left-1/2 md:-translate-x-1/2 top-0 w-1 bg-gradient-to-b from-primary via-secondary to-transparent neon-border"
          ></motion.div>

          <div className="space-y-16">
            {journeyData.map((item, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className={`relative flex flex-col md:flex-row gap-8 md:gap-0 items-center justify-between ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-8 md:left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-background border-4 border-primary z-20 box-glow-primary"></div>
                
                {/* Content Card */}
                <div className={`w-full pl-16 md:pl-0 md:w-5/12 flex ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}>
                  <motion.div 
                    whileHover={{ scale: 1.02 }}
                    className="glassmorphism p-6 rounded-2xl border border-white/10 hover:border-primary/50 transition-all duration-300 w-full"
                  >
                    <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-sm font-bold rounded-full mb-3">
                      {item.year}
                    </span>
                    <h3 className="text-2xl font-bold text-gray-100 mb-1">{item.role}</h3>
                    <h4 className="text-lg font-medium text-secondary mb-4">{item.company}</h4>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
