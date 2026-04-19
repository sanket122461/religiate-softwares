import { ImageWithFallback } from './figma/ImageWithFallback';

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1758873271824-a3216c80d1ac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
          alt="Digital marketing team"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl mb-6 leading-tight">
            Transform Your Brand into a Market Leader
          </h1>
          <p className="text-xl sm:text-2xl mb-8 text-white/90 max-w-2xl">
            We craft data-driven digital strategies that turn your vision into measurable growth.
            From branding to conversion optimization, we make your business unforgettable.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="px-8 py-4 bg-white text-indigo-600 rounded-lg hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
              Get Your Free Strategy Session
            </button>
            <button className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg hover:bg-white/10 transition-all">
              View Our Work
            </button>
          </div>

          <div className="mt-12 flex flex-wrap gap-8 text-sm">
            <div>
              <div className="text-3xl mb-1">250+</div>
              <div className="text-white/80">Brands Transformed</div>
            </div>
            <div>
              <div className="text-3xl mb-1">4.5x</div>
              <div className="text-white/80">Avg. ROI Increase</div>
            </div>
            <div>
              <div className="text-3xl mb-1">98%</div>
              <div className="text-white/80">Client Satisfaction</div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}
