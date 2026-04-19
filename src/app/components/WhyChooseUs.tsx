export function WhyChooseUs() {
  const benefits = [
    {
      title: "Data-Driven Strategy",
      description: "Every decision backed by analytics and market research, not guesswork"
    },
    {
      title: "Dedicated Team",
      description: "Your success manager and specialist team committed to your growth"
    },
    {
      title: "Transparent Reporting",
      description: "Real-time dashboards and monthly reviews showing exactly what's working"
    },
    {
      title: "Proven Track Record",
      description: "250+ successful campaigns across diverse industries and markets"
    },
    {
      title: "Agile Approach",
      description: "Quick pivots and continuous optimization based on performance data"
    },
    {
      title: "Full-Service Solutions",
      description: "Everything from strategy to execution under one roof, seamlessly integrated"
    }
  ];

  return (
    <section className="py-24 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl sm:text-5xl mb-6">Why Leading Brands Choose Us</h2>
            <p className="text-xl text-gray-300 mb-8">
              We're not just another agency. We're your growth partner, combining strategic thinking
              with creative excellence and data-driven execution to deliver measurable results.
            </p>
            <div className="space-y-6">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start">
                  <div className="flex-shrink-0 w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center mr-4 mt-1">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl mb-1">{benefit.title}</h3>
                    <p className="text-gray-400">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-indigo-600 to-purple-600 p-12 rounded-2xl">
            <h3 className="text-3xl mb-6">Our Process</h3>
            <div className="space-y-6">
              {[
                { step: "1", title: "Discovery", desc: "Deep dive into your business, market, and goals" },
                { step: "2", title: "Strategy", desc: "Custom roadmap with clear KPIs and milestones" },
                { step: "3", title: "Execution", desc: "Launch campaigns with precision and creativity" },
                { step: "4", title: "Optimize", desc: "Continuous testing and improvement for maximum ROI" }
              ].map((phase, index) => (
                <div key={index} className="flex items-start">
                  <div className="flex-shrink-0 w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center mr-4">
                    <span className="text-xl">{phase.step}</span>
                  </div>
                  <div>
                    <h4 className="text-xl mb-1">{phase.title}</h4>
                    <p className="text-white/80">{phase.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
