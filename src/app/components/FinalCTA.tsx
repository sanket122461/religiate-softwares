export function FinalCTA() {
  return (
    <section className="py-24 bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
      <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
        <h2 className="text-4xl sm:text-5xl mb-6">
          Ready to Transform Your Brand?
        </h2>
        <p className="text-xl mb-12 text-white/90">
          Let's discuss how we can help you achieve breakthrough growth.
          Book a free 30-minute strategy session—no commitment required.
        </p>

        <form className="max-w-xl mx-auto space-y-4 mb-8">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full px-6 py-4 rounded-lg text-gray-900 placeholder:text-gray-500"
          />
          <input
            type="email"
            placeholder="Email Address"
            className="w-full px-6 py-4 rounded-lg text-gray-900 placeholder:text-gray-500"
          />
          <input
            type="text"
            placeholder="Company Name"
            className="w-full px-6 py-4 rounded-lg text-gray-900 placeholder:text-gray-500"
          />
          <textarea
            placeholder="Tell us about your goals..."
            rows={4}
            className="w-full px-6 py-4 rounded-lg text-gray-900 placeholder:text-gray-500"
          />
          <button
            type="submit"
            className="w-full px-8 py-4 bg-white text-indigo-600 rounded-lg hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
          >
            Get Your Free Strategy Session
          </button>
        </form>

        <div className="flex flex-wrap justify-center gap-8 text-sm text-white/80">
          <div className="flex items-center">
            <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            No credit card required
          </div>
          <div className="flex items-center">
            <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            Cancel anytime
          </div>
          <div className="flex items-center">
            <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            Results guaranteed
          </div>
        </div>
      </div>
    </section>
  );
}
