const FEATURES = [
  {
    icon: '📚',
    title: 'PDF & eBook',
    description: 'Printable worksheets & beautiful e-books available anytime',
  },
  {
    icon: '🔊',
    title: 'Audio Narration',
    description: 'Read aloud in a calm, engaging voice with text-to-speech',
  },
  {
    icon: '🌐',
    title: '16 Languages',
    description: 'Full multilingual support for diaspora communities worldwide',
  },
];

const BENEFITS = [
  '🛡️ 100% Safe & Child Friendly',
  '📚 26 Beautiful Topics',
  '✓ Sadaqah Jariyah Model',
  '🌍 For Muslim Diaspora',
];

export default function Features() {
  return (
    <section className="py-12 md:py-20 bg-gradient-to-b from-emerald-50 to-white">
      <div className="container mx-auto px-4">
        {/* Features Grid */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <p className="text-sm font-semibold text-orange-600 uppercase tracking-wide mb-2">
              ⭐ Features
            </p>
            <h2 className="heading-lg text-emerald-900">
              Learning Made Easy
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {FEATURES.map((feature, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 md:p-8 shadow-md hover:shadow-2xl hover:scale-105 hover:-translate-y-2 transition-all border border-emerald-100 text-center animate-in fade-in slide-in-from-bottom-4 duration-500"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="text-4xl mb-4 group-hover:scale-125 transition-transform duration-300 inline-block animate-bounce" style={{ animationDelay: `${index * 0.1}s` }}>{feature.icon}</div>
                <h3 className="heading-sm text-emerald-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Benefits Section */}
        <div className="bg-gradient-to-r from-emerald-600 to-emerald-500 rounded-3xl p-8 md:p-12 text-white">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {BENEFITS.map((benefit, index) => (
              <div key={index} className="text-center">
                <p className="text-sm md:text-base font-medium">
                  {benefit}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
