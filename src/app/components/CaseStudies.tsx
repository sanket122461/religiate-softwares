import { ImageWithFallback } from './figma/ImageWithFallback';

export function CaseStudies() {
  const cases = [
    {
      client: "TechStart Inc.",
      industry: "SaaS",
      image: "https://images.unsplash.com/photo-1702047054352-cf264d3b1a9c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
      challenge: "Low brand awareness in competitive market",
      results: [
        { metric: "350%", label: "Increase in organic traffic" },
        { metric: "2.8x", label: "Lead generation growth" },
        { metric: "45%", label: "Reduction in CAC" }
      ]
    },
    {
      client: "EcoLiving Co.",
      industry: "E-commerce",
      image: "https://images.unsplash.com/photo-1686551899991-48002618adb4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
      challenge: "Poor conversion rates and brand inconsistency",
      results: [
        { metric: "180%", label: "Conversion rate increase" },
        { metric: "$2.4M", label: "Additional revenue" },
        { metric: "5x", label: "Social engagement growth" }
      ]
    },
    {
      client: "FinanceFlow",
      industry: "FinTech",
      image: "https://images.unsplash.com/photo-1702047143580-0f349be86369?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
      challenge: "Complex product positioning and customer acquisition",
      results: [
        { metric: "220%", label: "Qualified leads increase" },
        { metric: "62%", label: "Customer acquisition growth" },
        { metric: "4.2x", label: "Marketing ROI" }
      ]
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl mb-4">Proven Results for Real Businesses</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            See how we've helped companies like yours achieve breakthrough growth
          </p>
        </div>

        <div className="space-y-12">
          {cases.map((caseStudy, index) => (
            <div
              key={index}
              className="grid md:grid-cols-2 gap-8 items-center bg-gray-50 rounded-2xl overflow-hidden hover:shadow-lg transition-shadow"
            >
              <div className={`${index % 2 === 1 ? 'md:order-2' : ''}`}>
                <ImageWithFallback
                  src={caseStudy.image}
                  alt={caseStudy.client}
                  className="w-full h-80 object-cover"
                />
              </div>
              <div className="p-8">
                <div className="inline-block px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm mb-4">
                  {caseStudy.industry}
                </div>
                <h3 className="text-3xl mb-3">{caseStudy.client}</h3>
                <p className="text-gray-600 mb-6">
                  <span className="font-medium">Challenge:</span> {caseStudy.challenge}
                </p>
                <div className="grid grid-cols-3 gap-4">
                  {caseStudy.results.map((result, idx) => (
                    <div key={idx} className="text-center">
                      <div className="text-3xl text-indigo-600 mb-1">{result.metric}</div>
                      <div className="text-sm text-gray-600">{result.label}</div>
                    </div>
                  ))}
                </div>
                <button className="mt-6 text-indigo-600 hover:text-indigo-700 flex items-center">
                  Read full case study
                  <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
