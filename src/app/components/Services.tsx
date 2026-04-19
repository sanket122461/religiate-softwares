export function Services() {
  const services = [
    {
      icon: "🎯",
      title: "Brand Strategy",
      description: "We define your unique market position and create a brand identity that resonates with your ideal customers.",
      features: ["Market Research", "Brand Positioning", "Visual Identity"]
    },
    {
      icon: "📈",
      title: "Digital Marketing",
      description: "Data-driven campaigns across all channels that generate qualified leads and maximize your marketing ROI.",
      features: ["SEO & SEM", "Social Media", "Content Marketing"]
    },
    {
      icon: "💡",
      title: "Creative Design",
      description: "Award-winning design that tells your story and creates emotional connections with your audience.",
      features: ["Web Design", "Brand Assets", "Campaign Creative"]
    },
    {
      icon: "🔄",
      title: "Conversion Optimization",
      description: "We analyze user behavior and optimize every touchpoint to turn more visitors into loyal customers.",
      features: ["A/B Testing", "UX Analysis", "Landing Pages"]
    },
    {
      icon: "📱",
      title: "Social Media Management",
      description: "Build engaged communities and amplify your message with strategic content and community management.",
      features: ["Content Creation", "Community Engagement", "Analytics"]
    },
    {
      icon: "📊",
      title: "Analytics & Insights",
      description: "Make informed decisions with comprehensive reporting and actionable insights from your marketing data.",
      features: ["Performance Tracking", "Custom Reports", "Strategic Recommendations"]
    }
  ];

  return (
    <section className="py-24 bg-gray-50" id="services">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl mb-4">Services That Drive Results</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Full-spectrum digital marketing and branding solutions designed to accelerate your growth
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="text-5xl mb-4">{service.icon}</div>
              <h3 className="text-2xl mb-3">{service.title}</h3>
              <p className="text-gray-600 mb-4">{service.description}</p>
              <ul className="space-y-2">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-gray-700">
                    <svg className="w-5 h-5 text-indigo-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
