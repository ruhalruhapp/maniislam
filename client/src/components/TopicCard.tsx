interface TopicCardProps {
  number: number;
  category: string;
  title: string;
  description: string;
  image: string;
}

export default function TopicCard({
  number,
  category,
  title,
  description,
  image,
}: TopicCardProps) {
  return (
    <div className="group h-full bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 transform hover:scale-110 hover:-translate-y-2 cursor-pointer border-2 border-emerald-100 hover:border-orange-300">
      {/* Image Container */}
      <div className="relative h-48 md:h-56 overflow-hidden bg-gradient-to-br from-emerald-100 to-orange-100">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        {/* Number Badge */}
        <div className="absolute top-3 left-3 bg-gradient-to-br from-emerald-600 to-emerald-500 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm shadow-lg group-hover:scale-125 transition-transform duration-300">
          {number}
        </div>
      </div>

      {/* Content */}
      <div className="p-4 md:p-5">
        {/* Category */}
        <p className="text-xs font-semibold text-orange-600 uppercase tracking-widest mb-2 group-hover:text-orange-700 transition-colors">
          ✨ {category}
        </p>

        {/* Title */}
        <h3 className="heading-sm text-emerald-900 mb-2 line-clamp-2">
          {title}
        </h3>

        {/* Description */}
        <p className="text-sm text-gray-600 line-clamp-2">
          {description}
        </p>
      </div>

      {/* Hover Indicator */}
      <div className="h-2 bg-gradient-to-r from-emerald-500 via-orange-400 to-orange-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
    </div>
  );
}
