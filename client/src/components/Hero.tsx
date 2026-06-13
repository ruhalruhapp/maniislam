import { Button } from '@/components/ui/button';

const HERO_URL = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663205476976/BWir7kPMzwaAGCc4aQHwNp/hero-banner-UMoqJzvUg4QEzEbgPsYUef.webp';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-emerald-50 to-white">
      {/* Background Image */}
      <div className="absolute inset-0 opacity-80">
        <img
          src={HERO_URL}
          alt="Children learning together"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative container mx-auto px-4 py-12 md:py-24 flex flex-col items-center justify-center min-h-[500px] md:min-h-[600px]">
        <div className="text-center max-w-2xl">
          {/* Decorative Elements */}
          <div className="flex justify-center gap-3 mb-6 text-3xl">
            <span className="animate-bounce" style={{ animationDelay: '0s' }}>✨</span>
            <span className="animate-bounce" style={{ animationDelay: '0.15s' }}>🌟</span>
            <span className="animate-bounce" style={{ animationDelay: '0.3s' }}>💖</span>
            <span className="animate-bounce" style={{ animationDelay: '0.45s' }}>🎉</span>
          </div>

          {/* Title */}
          <h1 className="display-lg text-emerald-900 mb-4 animate-in fade-in slide-in-from-top-4 duration-700">
            ABC of Islam
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-emerald-700 font-medium mb-6 animate-in fade-in slide-in-from-top-4 duration-700 delay-100">
            A Journey of Faith for Young Hearts
          </p>

          {/* Description */}
          <p className="text-base md:text-lg text-gray-700 mb-8 leading-relaxed">
            Discover the beautiful world of Islam through 26 wonderful topics. Learn through play & growth with stories crafted just for you!
          </p>

          {/* CTA Button */}
          <Button
            size="lg"
            className="bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-700 hover:to-emerald-600 text-white font-semibold px-8 py-6 text-lg rounded-full shadow-lg hover:shadow-2xl transition-all transform hover:scale-110 hover:-translate-y-1 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300 active:scale-95"
          >
            Start the Islam Journey ✨⭐💖
          </Button>

          {/* Sneak Peek Badge */}
          <div className="mt-8 inline-block bg-white/80 backdrop-blur px-4 py-2 rounded-full text-sm font-medium text-emerald-700 border border-emerald-200">
            📖 Sneak Peek
          </div>
        </div>
      </div>
    </section>
  );
}
