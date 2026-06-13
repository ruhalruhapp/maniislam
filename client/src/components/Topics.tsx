import { useState } from 'react';
import TopicCard from './TopicCard';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const TOPICS = [
  {
    number: 1,
    category: 'Pilgrimage',
    title: 'Hajj Overview',
    description: 'The sacred journey to Makkah',
    image: 'https://ik.imagekit.io/4zbzbdytp/imgi_32_hajj_overview-9BS5YUf8qgFKvNgAVo2DpT.webp?updatedAt=1781117901578',
  },
  {
    number: 2,
    category: 'Pilgrimage',
    title: 'Hajj - Tawaf',
    description: 'Circling the Kaaba with devotion',
    image: 'https://ik.imagekit.io/4zbzbdytp/imgi_34_hajj_tawaf-JnqzETz9JvBBfTtU5N4BZp.webp?updatedAt=1781117901392',
  },
  {
    number: 3,
    category: 'Pilgrimage',
    title: 'Hajj - Arafat',
    description: 'Standing on the Mount of Mercy',
    image: 'https://ik.imagekit.io/4zbzbdytp/imgi_35_hajj_arafat-Ky7rNefi2KRZ3vhhsqrco7.webp?updatedAt=1781117900063',
  },
  {
    number: 4,
    category: 'Pilgrimage',
    title: 'Umrah',
    description: 'The lesser pilgrimage, full of reward',
    image: 'https://ik.imagekit.io/4zbzbdytp/imgi_36_umrah_overview-3LfE8fvLhVx5n4BXhx4e6G.webp?updatedAt=1781117901301',
  },
  {
    number: 5,
    category: 'Charity',
    title: 'Zakat',
    description: 'Purifying wealth through giving',
    image: 'https://ik.imagekit.io/4zbzbdytp/imgi_45_zakat_overview-iB69C239XxvYzdfsgqWaNR.webp?updatedAt=1781117902141',
  },
  {
    number: 6,
    category: 'Charity',
    title: 'Sadaqah',
    description: 'Voluntary giving for the love of Allah',
    image: 'https://ik.imagekit.io/4zbzbdytp/imgi_46_sadaqah_voluntary-metCJkjaZZWHwc3n86346d.webp?updatedAt=1781117902191',
  },
  {
    number: 7,
    category: 'Charity',
    title: 'Waqf - Legacy',
    description: 'Endowments that benefit generations',
    image: 'https://ik.imagekit.io/4zbzbdytp/imgi_47_waqf_legacy-ZgCfWYRcZfU4PJmtwp6iQP.webp?updatedAt=1781117901425',
  },
  {
    number: 8,
    category: 'Charity',
    title: 'Orphan Sponsorship',
    description: 'Caring for those in need',
    image: 'https://ik.imagekit.io/4zbzbdytp/imgi_48_orphan_sponsorship-8YUFEqUpz2f2EeNxAADza3.webp?updatedAt=1781117900823',
  },
  {
    number: 9,
    category: 'Charity',
    title: 'Helping the Poor',
    description: 'Compassion in action',
    image: 'https://ik.imagekit.io/4zbzbdytp/imgi_49_helping_poor-U5D8ku4zAEtynvxQn7rYfo.webp?updatedAt=1781117900795',
  },
  {
    number: 10,
    category: 'Charity',
    title: 'Hiba - Gifts',
    description: 'The joy of giving gifts',
    image: 'https://ik.imagekit.io/4zbzbdytp/imgi_50_hiba_gifts-6i3784QxV2uUz9RuU6ni4m.webp?updatedAt=1781117899322',
  },
  {
    number: 11,
    category: 'Fasting',
    title: 'Ramadan Overview',
    description: 'The blessed month of fasting & reflection',
    image: 'https://ik.imagekit.io/4zbzbdytp/imgi_39_ramadan_overview-KSNdX85Mzos8r2Xf3JL6rh.webp?updatedAt=1781117901328',
  },
  {
    number: 12,
    category: 'Fasting',
    title: 'Ramadan - Fasting',
    description: 'Spiritual discipline and growth',
    image: 'https://ik.imagekit.io/4zbzbdytp/imgi_40_ramadan_fasting-SeQhGeRR5buiYbtryMhUKA.webp?updatedAt=1781117899738',
  },
  {
    number: 13,
    category: 'Fasting',
    title: 'Ramadan - Quran',
    description: 'Connecting with the Holy Quran',
    image: 'https://ik.imagekit.io/4zbzbdytp/imgi_41_ramadan_quran-Q4vPHzY2VWydTXwzmZNchH.webp?updatedAt=1781117900610',
  },
  {
    number: 14,
    category: 'Celebration',
    title: 'Eid al-Fitr',
    description: 'Celebrating the end of Ramadan',
    image: 'https://ik.imagekit.io/4zbzbdytp/imgi_42_eid_fitr_celebration-WoRzqkwEMUXtjWTsNNttWJ.webp?updatedAt=1781117904296',
  },
  {
    number: 15,
    category: 'Celebration',
    title: 'Eid al-Adha',
    description: 'The Festival of Sacrifice',
    image: 'https://ik.imagekit.io/4zbzbdytp/imgi_43_eid_adha_celebration-a8nckcQaGvn3CYJJy7ta5A.webp?updatedAt=1781117903366',
  },
  {
    number: 16,
    category: 'Celebration',
    title: 'Eid Celebrations',
    description: 'Two joyful celebrations for Muslims',
    image: 'https://ik.imagekit.io/4zbzbdytp/imgi_44_eid_fitr_vs_adha-5iDNf8qryiopWpY9KdzQY6.webp?updatedAt=1781117900159',
  },
  {
    number: 17,
    category: 'Truth',
    title: 'Myths & Facts',
    description: 'Separating truth from misconception',
    image: 'https://ik.imagekit.io/4zbzbdytp/imgi_24_topic_myths_facts-9XosEGtJZUumCGvLgPN7Zd.webp?updatedAt=1781117901326',
  },
  {
    number: 18,
    category: 'Prophet',
    title: 'Prophet Muhammad ﷺ',
    description: 'The journey of the final messenger',
    image: 'https://ik.imagekit.io/4zbzbdytp/imgi_19_topic_prophet_journey-8ffuT33CJYiTZzo3bCifJ9.webp?updatedAt=1781117900256',
  },
  {
    number: 19,
    category: 'Stories',
    title: 'Prophet Stories',
    description: 'Adam, Nuh, Musa & more — timeless tales',
    image: 'https://ik.imagekit.io/4zbzbdytp/imgi_3_prophet_stories_feature-FtRej2zvGTyPa9u6r2MF85.webp?updatedAt=1781117901347',
  },
  {
    number: 20,
    category: 'Worship',
    title: 'Prayer - Salah',
    description: 'The pillar of our faith',
    image: 'https://ik.imagekit.io/4zbzbdytp/imgi_11_topic_prayer_salah-AiQHjTprGERKrV6ZWGWS6N.webp?updatedAt=1781117901214',
  },
  {
    number: 21,
    category: 'Lifestyle',
    title: 'Islamic Dress',
    description: 'Modesty and dignity',
    image: 'https://ik.imagekit.io/4zbzbdytp/imgi_13_topic_islamic_dress-7whwzZgTnmsVkCdmrsGaFv.webp?updatedAt=1781117899286',
  },
  {
    number: 22,
    category: 'Lifestyle',
    title: 'Growing Up - Boys',
    description: 'Understanding puberty',
    image: 'https://ik.imagekit.io/4zbzbdytp/imgi_14_topic_puberty_boys-DQaQiNumt4aNW5sZMnqB95.webp?updatedAt=1781117901195',
  },
  {
    number: 23,
    category: 'Lifestyle',
    title: 'Growing Up - Girls',
    description: 'Understanding puberty',
    image: 'https://ik.imagekit.io/4zbzbdytp/imgi_15_topic_puberty_girls-JjdSdoMjc8PePDS9WEk4mb.webp?updatedAt=1781117900282',
  },
  {
    number: 24,
    category: 'Lifestyle',
    title: 'Halal & Haram',
    description: 'Understanding what is permitted',
    image: 'https://ik.imagekit.io/4zbzbdytp/imgi_16_topic_halal_haram_food-2MdETNGseNCerrvGkHzkzE.webp?updatedAt=1781117900194',
  },
  {
    number: 25,
    category: 'Values',
    title: 'Respect Elders',
    description: 'Honoring those who came before',
    image: 'https://ik.imagekit.io/4zbzbdytp/imgi_17_topic_respect_elders-6wUPfPgJRqgzEPbLKEPMkD.webp?updatedAt=1781117900196',
  },
  {
    number: 26,
    category: 'Worship',
    title: 'Pillar Duas',
    description: 'Prayers for spiritual strength',
    image: 'https://ik.imagekit.io/4zbzbdytp/imgi_10_pillar_duas-EqyXdQq6eb7Aov9Lmrvy3T.webp?updatedAt=1781117901995',
  },
];

export default function Topics() {
  const [scrollPosition, setScrollPosition] = useState(0);

  const scroll = (direction: 'left' | 'right') => {
    const container = document.getElementById('topics-scroll');
    if (container) {
      const scrollAmount = 400;
      const newPosition = direction === 'left'
        ? Math.max(0, scrollPosition - scrollAmount)
        : scrollPosition + scrollAmount;
      container.scrollTo({ left: newPosition, behavior: 'smooth' });
      setScrollPosition(newPosition);
    }
  };

  return (
    <section className="py-12 md:py-20 bg-gradient-to-b from-white to-emerald-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="mb-8 md:mb-12">
          <p className="text-sm font-semibold text-orange-600 uppercase tracking-wide mb-2 animate-pulse">
            📚 Topics
          </p>
          <h2 className="heading-lg text-emerald-900 mb-2 animate-in fade-in slide-in-from-left-4 duration-700">
            Topics ♥ Waiting for You
          </h2>
          <p className="text-gray-600">
            Explore all 26 beautiful chapters of this amazing journey
          </p>
        </div>

        {/* Topics Grid - Desktop */}
        <div className="hidden md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TOPICS.map((topic, index) => (
            <div
              key={topic.number}
              className="animate-in fade-in slide-in-from-bottom-4 duration-500"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <TopicCard {...topic} />
            </div>
          ))}
        </div>

        {/* Topics Carousel - Mobile/Tablet */}
        <div className="md:hidden relative">
          <div
            id="topics-scroll"
            className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth"
            style={{ scrollBehavior: 'smooth' }}
          >
            {TOPICS.map((topic) => (
              <div key={topic.number} className="flex-shrink-0 w-72 snap-center animate-in fade-in duration-500">
                <TopicCard {...topic} />
              </div>
            ))}
          </div>

          {/* Scroll Buttons */}
          <button
            onClick={() => scroll('left')}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition-all z-10 hover:bg-emerald-50 hover:scale-110 duration-200"
          >
            <ChevronLeft className="w-5 h-5 text-emerald-600" />
          </button>
          <button
            onClick={() => scroll('right')}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition-all z-10 hover:bg-emerald-50 hover:scale-110 duration-200"
          >
            <ChevronRight className="w-5 h-5 text-emerald-600" />
          </button>
        </div>
      </div>
    </section>
  );
}
