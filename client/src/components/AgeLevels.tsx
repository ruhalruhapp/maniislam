import { Button } from '@/components/ui/button';

const LEVELS = [
  {
    id: 'beginner',
    emoji: '🌱',
    title: 'Beginner',
    ageRange: 'Ages 5–7',
    description: 'Simple stories and colorful visuals',
    color: 'from-yellow-100 to-yellow-50',
    borderColor: 'border-yellow-200',
  },
  {
    id: 'explorer',
    emoji: '🔍',
    title: 'Explorer',
    ageRange: 'Ages 8–11',
    description: 'Deeper learning with interactive content',
    color: 'from-blue-100 to-blue-50',
    borderColor: 'border-blue-200',
  },
  {
    id: 'thinker',
    emoji: '🧠',
    title: 'Thinker',
    ageRange: 'Ages 12–14',
    description: 'Advanced topics and critical thinking',
    color: 'from-emerald-100 to-emerald-50',
    borderColor: 'border-emerald-200',
    featured: true,
  },
];

export default function AgeLevels() {
  return (
    <section className="py-12 md:py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <p className="text-sm font-semibold text-orange-600 uppercase tracking-wide mb-2">
            👶 Choose Your Level
          </p>
          <h2 className="heading-lg text-emerald-900 mb-4">
            Choose Your Level
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            The content adapts automatically to your age
          </p>
        </div>

        {/* Levels Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 animate-in fade-in duration-700">
          {LEVELS.map((level) => (
            <div
              key={level.id}
              className={`relative group transition-all duration-300 ${
                level.featured
                  ? 'md:scale-105 md:ring-2 md:ring-emerald-500 md:ring-offset-4 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200'
                  : 'animate-in fade-in slide-in-from-bottom-4 duration-700'
              }`}
            >
              <div
                className={`bg-gradient-to-br ${level.color} border-2 ${level.borderColor} rounded-3xl p-6 md:p-8 text-center transition-all duration-300 hover:shadow-2xl hover:scale-105 hover:-translate-y-2 ${
                  level.featured ? 'shadow-lg' : 'shadow-md hover:shadow-lg'
                }`}
              >
                {/* Featured Badge */}
                {level.featured && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-emerald-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                    ✓ Recommended
                  </div>
                )}

                {/* Emoji */}
                <div className="text-5xl md:text-6xl mb-4 group-hover:scale-125 transition-transform duration-300 inline-block">{level.emoji}</div>

                {/* Title */}
                <h3 className="heading-md text-gray-900 mb-1">
                  {level.title}
                </h3>

                {/* Age Range */}
                <p className="text-sm font-semibold text-gray-600 mb-3">
                  {level.ageRange}
                </p>

                {/* Description */}
                <p className="text-sm text-gray-700 mb-6">
                  {level.description}
                </p>

                {/* Button */}
                <Button
                  variant={level.featured ? 'default' : 'outline'}
                  className={`w-full rounded-full font-semibold transition-all ${
                    level.featured
                      ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                      : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  Choose Level
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
