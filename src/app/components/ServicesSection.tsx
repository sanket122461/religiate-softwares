import { motion } from 'motion/react';
import { useInView } from 'react-intersection-observer';
import { useState } from 'react';

export function ServicesSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const services = [
    {
      icon: '🚀',
      title: 'Brand Strategy & Identity',
      description: 'Transform your brand from forgettable to unforgettable with positioning that cuts through the noise.',
      highlights: ['Brand Positioning', 'Visual Identity', 'Brand Guidelines', 'Market Research'],
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: '📱',
      title: 'Social Media Marketing',
      description: 'Build communities that engage, advocate, and convert with content that stops the scroll.',
      highlights: ['Content Strategy', 'Community Management', 'Influencer Partnerships', 'Paid Social'],
      color: 'from-pink-500 to-rose-500',
    },
    {
      icon: '🎨',
      title: 'Creative Design',
      description: 'From websites to campaigns, we create designs that don\'t just look good—they perform.',
      highlights: ['Web Design', 'Campaign Creative', 'Motion Graphics', 'UI/UX Design'],
      color: 'from-purple-600 to-indigo-600',
    },
    {
      icon: '📈',
      title: 'Performance Marketing',
      description: 'ROI-focused campaigns that turn ad spend into profit machines with precision targeting.',
      highlights: ['Google Ads', 'Facebook Ads', 'LinkedIn Ads', 'Retargeting'],
      color: 'from-indigo-500 to-blue-500',
    },
    {
      icon: '✍️',
      title: 'Content Marketing',
      description: 'Stories that sell, educate, and inspire action. Content that ranks and converts.',
      highlights: ['SEO Content', 'Blog Strategy', 'Video Content', 'Email Campaigns'],
      color: 'from-rose-500 to-orange-500',
    },
    {
      icon: '🔍',
      title: 'SEO & Analytics',
      description: 'Dominate search rankings and make data-driven decisions with comprehensive tracking.',
      highlights: ['Technical SEO', 'Link Building', 'GA4 Setup', 'Conversion Tracking'],
      color: 'from-blue-500 to-cyan-500',
    },
  ];

  return (
    <section id="services" ref={ref} className="py-32 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-5" />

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
            className="inline-block px-6 py-2 bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 rounded-full text-sm mb-6"
          >
            Our Services
          </motion.span>
          <h2 className="text-5xl sm:text-6xl mb-6 bg-gradient-to-r from-purple-900 to-pink-700 bg-clip-text text-transparent">
            Full-Stack Digital Solutions
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From strategy to execution, we handle every aspect of your digital presence
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="relative group"
            >
              <motion.div
                whileHover={{ y: -10 }}
                className="h-full bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all border border-gray-100 relative overflow-hidden"
              >
                {/* Gradient Background on Hover */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: hoveredIndex === index ? 0.1 : 0 }}
                  className={`absolute inset-0 bg-gradient-to-br ${service.color}`}
                />

                <div className="relative z-10">
                  <motion.div
                    whileHover={{ scale: 1.2, rotate: 10 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                    className="text-6xl mb-6"
                  >
                    {service.icon}
                  </motion.div>

                  <h3 className="text-2xl mb-4 text-gray-900">
                    {service.title}
                  </h3>

                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {service.description}
                  </p>

                  <div className="space-y-2">
                    {service.highlights.map((highlight, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -20 }}
                        animate={hoveredIndex === index ? { opacity: 1, x: 0 } : { opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="flex items-center text-sm text-gray-700"
                      >
                        <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${service.color} mr-3`} />
                        {highlight}
                      </motion.div>
                    ))}
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`mt-6 px-6 py-3 bg-gradient-to-r ${service.color} text-white rounded-full text-sm shadow-lg hover:shadow-xl transition-all`}
                  >
                    Learn More →
                  </motion.button>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
