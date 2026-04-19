import { motion } from 'motion/react';
import { useInView } from 'react-intersection-observer';
import { useState } from 'react';

export function TestimonialsSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      quote: "DigitalPulse didn't just increase our sales—they revolutionized our entire digital strategy. Within 4 months, we saw a 380% increase in qualified leads. Their team feels like an extension of our company.",
      author: 'Sarah Mitchell',
      role: 'CEO, TechVision Pro',
      avatar: 'SM',
      company: 'TechVision',
      rating: 5,
    },
    {
      quote: "The ROI speaks for itself. We went from spending $50K/month with mediocre results to $30K/month with 10x better performance. Best marketing investment we've ever made.",
      author: 'James Rodriguez',
      role: 'CMO, EcoLife Commerce',
      avatar: 'JR',
      company: 'EcoLife',
      rating: 5,
    },
    {
      quote: "What sets DigitalPulse apart is their strategic thinking. They don't just execute—they challenge our assumptions and bring fresh perspectives that drive real growth.",
      author: 'Emily Chen',
      role: 'Founder, FinanceHub',
      avatar: 'EC',
      company: 'FinanceHub',
      rating: 5,
    },
    {
      quote: "From brand strategy to paid ads, every touchpoint was optimized for conversion. Our customer acquisition cost dropped by 60% while sales increased 250%. Simply incredible.",
      author: 'Marcus Johnson',
      role: 'VP Marketing, FitnessPro',
      avatar: 'MJ',
      company: 'FitnessPro',
      rating: 5,
    },
  ];

  return (
    <section id="testimonials" ref={ref} className="py-32 bg-gradient-to-br from-purple-50 via-white to-pink-50 relative overflow-hidden">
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
            Client Love
          </motion.span>
          <h2 className="text-5xl sm:text-6xl mb-6 bg-gradient-to-r from-purple-900 to-pink-700 bg-clip-text text-transparent">
            What Our Clients Say
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Don't just take our word for it—hear from the brands we've helped transform
          </p>
        </motion.div>

        {/* Featured Testimonial */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto mb-16"
        >
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            className="bg-gradient-to-br from-purple-600 to-pink-600 rounded-3xl p-12 text-white shadow-2xl"
          >
            <div className="flex items-center mb-6">
              {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                <motion.svg
                  key={i}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                  className="w-6 h-6 text-yellow-300"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </motion.svg>
              ))}
            </div>

            <p className="text-2xl mb-8 leading-relaxed italic">
              "{testimonials[activeIndex].quote}"
            </p>

            <div className="flex items-center">
              <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center mr-4 border border-white/30 text-xl">
                {testimonials[activeIndex].avatar}
              </div>
              <div>
                <div className="text-xl">{testimonials[activeIndex].author}</div>
                <div className="text-purple-100">{testimonials[activeIndex].role}</div>
              </div>
            </div>
          </motion.div>

          {/* Navigation Dots */}
          <div className="flex justify-center gap-3 mt-8">
            {testimonials.map((_, index) => (
              <motion.button
                key={index}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setActiveIndex(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === activeIndex
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 w-8'
                    : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </motion.div>

        {/* All Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              onClick={() => setActiveIndex(index)}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all cursor-pointer border border-gray-100"
            >
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-600 text-white rounded-full flex items-center justify-center mr-3">
                  {testimonial.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm truncate">{testimonial.author}</div>
                  <div className="text-xs text-gray-500 truncate">{testimonial.company}</div>
                </div>
              </div>
              <div className="flex mb-3">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-sm text-gray-600 line-clamp-3">{testimonial.quote}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
