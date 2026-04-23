import { moods, products } from '../data/mockData';
import { ArrowRight, Bookmark, BookmarkCheck } from 'lucide-react';

interface HomePageProps {
  onNavigate: (page: 'home' | 'premade' | 'curate' | 'trending' | 'profile') => void;
  onViewProduct: (id: string) => void;
  savedBrews: string[];
  onToggleSave: (id: string) => void;
}

export default function HomePage({ onNavigate, onViewProduct, savedBrews, onToggleSave }: HomePageProps) {
  return (
    <div className="pb-20">
      {/* Hero Banner */}
      <div className="bg-gradient-to-br from-[#3e2723] to-[#5d4037] text-white px-6 py-12">
        <h2 className="text-center mb-2">How Are You Feeling Today?</h2>
        <p className="text-center text-[#ffebee]">Discover your perfect brew based on your mood</p>
      </div>

      {/* Quick Navigation */}
      <div className="px-4 py-6 grid grid-cols-2 gap-4">
        <button
          onClick={() => onNavigate('premade')}
          className="bg-white rounded-xl p-4 shadow-md border-2 border-[#d7ccc8] hover:border-[#d32f2f] transition-all"
        >
          <div className="text-3xl mb-2">☕</div>
          <h3 className="text-[#3e2723] mb-1">Pre-Made Mixes</h3>
          <p className="text-sm text-[#5d4037]">Explore our RTD collection</p>
        </button>
        <button
          onClick={() => onNavigate('curate')}
          className="bg-gradient-to-br from-[#d32f2f] to-[#c62828] text-white rounded-xl p-4 shadow-md hover:shadow-lg transition-all"
        >
          <div className="text-3xl mb-2">✨</div>
          <h3 className="mb-1">Curate Your Brew</h3>
          <p className="text-sm text-[#ffebee]">AI-powered personalization</p>
        </button>
      </div>

      {/* Mood Grid */}
      <div className="px-4 py-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-[#3e2723]">Choose Your Mood</h3>
          <button 
            onClick={() => onNavigate('trending')}
            className="text-[#d32f2f] text-sm flex items-center gap-1"
          >
            See Trending <ArrowRight className="w-4 h-4" />
          </button>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {moods.map(mood => (
            <button
              key={mood.id}
              onClick={() => onNavigate('curate')}
              className="group relative overflow-hidden rounded-xl shadow-md hover:shadow-xl transition-all"
            >
              <img 
                src={mood.image} 
                alt={mood.label}
                className="w-full h-40 object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-2xl">{mood.emoji}</span>
                  <h4>{mood.label}</h4>
                </div>
                <p className="text-xs text-white/80">{mood.description}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Featured Products */}
      <div className="px-4 py-6 bg-white">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-[#3e2723]">Popular This Week</h3>
          <button 
            onClick={() => onNavigate('premade')}
            className="text-[#d32f2f] text-sm flex items-center gap-1"
          >
            View All <ArrowRight className="w-4 h-4" />
          </button>
        </div>
        <div className="space-y-4">
          {products.slice(0, 3).map(product => (
            <div 
              key={product.id}
              onClick={() => onViewProduct(product.id)}
              className="flex gap-4 bg-[#f8f5f0] rounded-xl p-4 cursor-pointer hover:shadow-md transition-shadow"
            >
              <img 
                src={product.image} 
                alt={product.name}
                className="w-24 h-24 object-cover rounded-lg"
              />
              <div className="flex-1">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <h4 className="text-[#3e2723]">{product.name}</h4>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleSave(product.id);
                    }}
                    className="text-[#d32f2f] p-1"
                  >
                    {savedBrews.includes(product.id) ? (
                      <BookmarkCheck className="w-5 h-5" />
                    ) : (
                      <Bookmark className="w-5 h-5" />
                    )}
                  </button>
                </div>
                <p className="text-sm text-[#5d4037] mb-2">{product.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-[#d32f2f]">₹{product.price}</span>
                  <span className="text-xs bg-[#d32f2f]/10 text-[#d32f2f] px-2 py-1 rounded-full">
                    {product.caffeineLevel} Caffeine
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
