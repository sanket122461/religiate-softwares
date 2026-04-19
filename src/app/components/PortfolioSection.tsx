import { motion } from 'motion/react';
import { useInView } from 'react-intersection-observer';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function PortfolioSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const portfolio = [
    {
      client: 'TechVision Pro',
      category: 'SaaS Platform',
      image: 'https://images.unsplash.com/photo-1702047054352-cf264d3b1a9c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
      results: '+420% Lead Growth',
      color: 'from-purple-600 to-pink-600',
    },
    {
      client: 'EcoLife Commerce',
      category: 'E-commerce',
      image: 'https://images.unsplash.com/photo-1686551899991-48002618adb4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
      results: '$3.2M Revenue Increase',
      color: 'from-green-600 to-teal-600',
    },
    {
      client: 'FinanceHub',
      category: 'FinTech',
      image: 'https://images.unsplash.com/photo-1702047143580-0f349be86369?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
      results: '280% ROI Boost',
      color: 'from-blue-600 to-indigo-600',
    },
    {
      client: 'FitnessPro App',
      category: 'Health & Wellness',
      image: 'https://images.unsplash.com/photo-1758873271824-a3216c80d1ac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
      results: '150K New Users',
      color: 'from-orange-600 to-red-600',
    },
  ];

  return (
    <section id="portfolio" ref={ref} className="py-32 bg-gray-900 text-white relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute top-0 right-0 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, -90, 0],
          }}
          transition={{ duration: 25, repeat: Infinity }}
          className="absolute bottom-0 left-0 w-96 h-96 bg-pink-600/20 rounded-full blur-3xl"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            className="inline-block px-6 py-2 bg-white/10 backdrop-blur-md text-white rounded-full text-sm mb-6 border border-white/20"
          >
            Success Stories
          </motion.span>
          <h2 className="text-5xl sm:text-6xl mb-6">
            Real Results, Real Impact
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            See how we've transformed businesses across industries with our strategic approach
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {portfolio.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative overflow-hidden rounded-3xl"
            >
              <div className="relative h-96 overflow-hidden">
                <ImageWithFallback
                  src={project.image}
                  alt={project.client}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />

                {/* Gradient Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-t ${project.color} opacity-60 group-hover:opacity-80 transition-opacity`} />

                {/* Content */}
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileHover={{ opacity: 1, y: 0 }}
                    className="transform transition-all"
                  >
                    <span className="inline-block px-4 py-2 bg-white/20 backdrop-blur-md rounded-full text-sm mb-4 border border-white/30">
                      {project.category}
                    </span>
                    <h3 className="text-3xl mb-3">
                      {project.client}
                    </h3>
                    <div className="flex items-center justify-between">
                      <p className="text-2xl">
                        {project.results}
                      </p>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/30 group-hover:bg-white/30 transition-all"
                      >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                      </motion.button>
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-16"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-5 bg-white text-gray-900 rounded-full text-lg shadow-2xl hover:shadow-white/20 transition-all"
          >
            View All Case Studies →
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
