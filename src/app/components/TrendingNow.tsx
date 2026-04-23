import { useState } from 'react';
import { products, testimonials } from '../data/mockData';
import { TrendingUp, MapPin, Clock, Heart } from 'lucide-react';

interface TrendingNowProps {
  onViewProduct: (id: string) => void;
  likedBrews: string[];
  onToggleLike: (id: string) => void;
}

export default function TrendingNow({ onViewProduct, likedBrews, onToggleLike }: TrendingNowProps) {
  const [selectedRegion, setSelectedRegion] = useState<string>('global');

  const regions = [
    { id: 'global', label: 'Global', flag: '🌍' },
    { id: 'india', label: 'India', flag: '🇮🇳' },
    { id: 'usa', label: 'USA', flag: '🇺🇸' },
    { id: 'korea', label: 'South Korea', flag: '🇰🇷' },
    { id: 'brazil', label: 'Brazil', flag: '🇧🇷' }
  ];

  // Mock trending data with likes and saves
  const trendingData = products.slice(0, 6).map((product, index) => ({
    ...product,
    likes: Math.floor(Math.random() * 500) + 100,
    saves: Math.floor(Math.random() * 300) + 50,
    trend: index % 2 === 0 ? 'up' : 'hot',
    userCount: Math.floor(Math.random() * 50) + 20
  }));

  return (
    <div className="pb-20">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#d32f2f] to-[#ff6f00] text-white px-6 py-8">
        <div className="flex items-center justify-center gap-2 mb-2">
          <TrendingUp className="w-6 h-6" />
          <h2 className="text-center">Trending Now</h2>
        </div>
        <p className="text-center text-sm text-[#ffebee]">
          What's popular around the world
        </p>
      </div>

      {/* Region Filter */}
      <div className="px-4 py-4 bg-white border-b border-[#d7ccc8] sticky top-[72px] z-40">
        <div className="flex items-center gap-2 mb-3">
          <MapPin className="w-4 h-4 text-[#5d4037]" />
          <span className="text-sm text-[#5d4037]">Region:</span>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2">
          {regions.map(region => (
            <button
              key={region.id}
              onClick={() => setSelectedRegion(region.id)}
              className={`px-4 py-2 rounded-full text-sm whitespace-nowrap transition-all ${
                selectedRegion === region.id
                  ? 'bg-[#d32f2f] text-white'
                  : 'bg-[#f8f5f0] text-[#5d4037] hover:bg-[#d7ccc8]'
              }`}
            >
              {region.flag} {region.label}
            </button>
          ))}
        </div>
      </div>

      {/* Trending Stats Banner */}
      <div className="px-4 py-6 bg-gradient-to-r from-[#3e2723] to-[#5d4037] text-white">
        <div className="flex items-center gap-2 mb-2">
          <Clock className="w-4 h-4" />
          <span className="text-sm">Last updated: 2 hours ago</span>
        </div>
        <h3 className="mb-1">
          Top Brews This Week in {regions.find(r => r.id === selectedRegion)?.label}
        </h3>
        <p className="text-sm text-[#ffebee]">
          Based on likes, saves, and community activity
        </p>
      </div>

      {/* Trending List */}
      <div className="px-4 py-6">
        <div className="space-y-4">
          {trendingData.map((item, index) => (
            <div 
              key={item.id}
              onClick={() => onViewProduct(item.id)}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow cursor-pointer"
            >
              <div className="flex gap-4 p-4">
                {/* Rank Badge */}
                <div className="flex flex-col items-center justify-center">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                    index === 0 ? 'bg-gradient-to-br from-yellow-400 to-yellow-600' :
                    index === 1 ? 'bg-gradient-to-br from-gray-300 to-gray-400' :
                    index === 2 ? 'bg-gradient-to-br from-orange-400 to-orange-600' :
                    'bg-[#d7ccc8]'
                  } text-white`}>
                    <span className="text-lg">#{index + 1}</span>
                  </div>
                  {item.trend === 'up' && (
                    <span className="text-xs text-green-600 mt-1">↑ Rising</span>
                  )}
                  {item.trend === 'hot' && (
                    <span className="text-xs text-[#d32f2f] mt-1">🔥 Hot</span>
                  )}
                </div>

                {/* Product Image */}
                <div className="relative">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-24 h-24 object-cover rounded-lg"
                  />
                </div>

                {/* Product Info */}
                <div className="flex-1">
                  <h4 className="text-[#3e2723] mb-1">{item.name}</h4>
                  <p className="text-xs text-[#5d4037] mb-2 line-clamp-2">{item.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-2">
                    {item.flavorTags.slice(0, 2).map(tag => (
                      <span 
                        key={tag}
                        className="text-xs bg-[#f8f5f0] text-[#5d4037] px-2 py-1 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex gap-3 text-xs text-[#5d4037]">
                      <span className="flex items-center gap-1">
                        <Heart className="w-3 h-3" />
                        {item.likes}
                      </span>
                      <span>💾 {item.saves}</span>
                      <span>👥 {item.userCount}</span>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleLike(item.id);
                      }}
                      className={`p-2 rounded-full transition-colors ${
                        likedBrews.includes(item.id)
                          ? 'bg-[#d32f2f] text-white'
                          : 'bg-[#f8f5f0] text-[#5d4037]'
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${likedBrews.includes(item.id) ? 'fill-current' : ''}`} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Community Highlights */}
      <div className="px-4 py-6 bg-white">
        <h3 className="text-[#3e2723] mb-4">Community Favorites</h3>
        <div className="space-y-4">
          {testimonials.slice(0, 4).map(testimonial => {
            const product = products.find(p => p.id === testimonial.mixId);
            return (
              <div 
                key={testimonial.id}
                className="bg-[#f8f5f0] rounded-xl p-4"
              >
                <div className="flex items-start gap-3 mb-3">
                  <img 
                    src={testimonial.avatar} 
                    alt={testimonial.userName}
                    className="w-10 h-10 rounded-full"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm text-[#3e2723]">{testimonial.userName}</span>
                      <span className="text-xs">{testimonial.countryFlag}</span>
                    </div>
                    <p className="text-xs text-[#5d4037] italic">"{testimonial.text}"</p>
                  </div>
                </div>
                {product && (
                  <button
                    onClick={() => onViewProduct(product.id)}
                    className="text-sm text-[#d32f2f] hover:underline"
                  >
                    Tried: {product.name} →
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
