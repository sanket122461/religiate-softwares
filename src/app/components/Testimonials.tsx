export function Testimonials() {
  const testimonials = [
    {
      quote: "Working with this agency transformed our entire digital presence. Within 6 months, we saw a 300% increase in qualified leads and our brand recognition skyrocketed.",
      author: "Sarah Chen",
      role: "CEO, TechStart Inc.",
      avatar: "SC"
    },
    {
      quote: "The strategic approach and creative execution exceeded our expectations. They didn't just deliver campaigns—they became a true growth partner.",
      author: "Marcus Rodriguez",
      role: "CMO, EcoLiving Co.",
      avatar: "MR"
    },
    {
      quote: "Their data-driven methodology and deep understanding of our market helped us achieve ROI we never thought possible. Best investment we've made.",
      author: "Jennifer Kim",
      role: "Founder, FinanceFlow",
      avatar: "JK"
    },
    {
      quote: "From brand strategy to execution, they delivered excellence at every step. Our conversion rates doubled and customer engagement is at an all-time high.",
      author: "David Patterson",
      role: "VP Marketing, GrowthHub",
      avatar: "DP"
    },
    {
      quote: "They took the time to understand our unique challenges and crafted solutions that actually work. The results speak for themselves.",
      author: "Amanda Foster",
      role: "Director of Digital, RetailMax",
      avatar: "AF"
    },
    {
      quote: "Finally, a marketing partner that focuses on results, not just vanity metrics. Our revenue has grown 250% since we started working together.",
      author: "Michael Tan",
      role: "CEO, CloudServe",
      avatar: "MT"
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-indigo-50 to-purple-50">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl mb-4">Trusted by Industry Leaders</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Don't just take our word for it—hear what our clients have to say
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-indigo-600 text-white rounded-full flex items-center justify-center mr-4">
                  {testimonial.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium truncate">{testimonial.author}</div>
                  <div className="text-sm text-gray-600 truncate">{testimonial.role}</div>
                </div>
              </div>
              <div className="text-yellow-400 mb-4">★★★★★</div>
              <p className="text-gray-700 leading-relaxed">"{testimonial.quote}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
