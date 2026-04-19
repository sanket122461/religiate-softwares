import { motion } from 'motion/react';
import { useInView } from 'react-intersection-observer';

export function AboutSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const features = [
    {
      icon: '🎯',
      title: 'Strategic Vision',
      description: 'We don\'t just execute—we strategize. Every campaign is backed by deep market research and data analysis.',
    },
    {
      icon: '⚡',
      title: 'Lightning Fast',
      description: 'Time is money. Our agile team delivers results in weeks, not months, without compromising quality.',
    },
    {
      icon: '💎',
      title: 'Premium Quality',
      description: 'Award-winning creative team with portfolios from Fortune 500 companies to innovative startups.',
    },
    {
      icon: '📊',
      title: 'Data Obsessed',
      description: 'Every decision is backed by analytics. We track, measure, and optimize for maximum ROI.',
    },
  ];

  return (
    <section id="about" ref={ref} className="py-32 bg-white relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-purple-100 rounded-full blur-3xl opacity-20" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-pink-100 rounded-full blur-3xl opacity-20" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-block px-6 py-2 bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 rounded-full text-sm mb-6"
          >
            About Us
          </motion.span>
          <h2 className="text-5xl sm:text-6xl mb-6 bg-gradient-to-r from-purple-900 to-pink-700 bg-clip-text text-transparent">
            We're Not Your Average Agency
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            DigitalPulse is where creativity meets conversion. We're a team of digital mavericks,
            brand storytellers, and growth hackers obsessed with one thing: making your business
            the talk of the industry.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group"
            >
              <div className="bg-gradient-to-br from-white to-purple-50 p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all border border-purple-100">
                <motion.div
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  className="text-6xl mb-4"
                >
                  {feature.icon}
                </motion.div>
                <h3 className="text-2xl mb-3 text-gray-900">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Company Stats */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl p-12 text-white"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <motion.div
                initial={{ scale: 0 }}
                animate={inView ? { scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="text-5xl mb-2"
              >
                8+ Years
              </motion.div>
              <p className="text-purple-100">Industry Excellence</p>
            </div>
            <div>
              <motion.div
                initial={{ scale: 0 }}
                animate={inView ? { scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.7 }}
                className="text-5xl mb-2"
              >
                50+ Awards
              </motion.div>
              <p className="text-purple-100">Won & Counting</p>
            </div>
            <div>
              <motion.div
                initial={{ scale: 0 }}
                animate={inView ? { scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.8 }}
                className="text-5xl mb-2"
              >
                24/7
              </motion.div>
              <p className="text-purple-100">Dedicated Support</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
