import { useState } from 'react';
import { products } from '../data/mockData';
import { Filter, Heart, Bookmark, BookmarkCheck } from 'lucide-react';

interface PreMadeMixesProps {
  onViewProduct: (id: string) => void;
  savedBrews: string[];
  onToggleSave: (id: string) => void;
  likedBrews: string[];
  onToggleLike: (id: string) => void;
}

export default function PreMadeMixes({ 
  onViewProduct, 
  savedBrews, 
  onToggleSave,
  likedBrews,
  onToggleLike 
}: PreMadeMixesProps) {
  const [selectedFilter, setSelectedFilter] = useState<string>('all');

  const filters = [
    { id: 'all', label: 'All' },
    { id: 'high-caffeine', label: 'High Caffeine' },
    { id: 'dairy-free', label: 'Dairy-Free' },
    { id: 'sugar-free', label: 'Sugar-Free' }
  ];

  const filteredProducts = products.filter(product => {
    if (selectedFilter === 'all') return true;
    if (selectedFilter === 'high-caffeine') return product.caffeineLevel === 'High';
    if (selectedFilter === 'dairy-free') return product.isDairyFree;
    if (selectedFilter === 'sugar-free') return product.isSugarFree;
    return true;
  });

  return (
    <div className="pb-20">
      {/* Header */}
      <div className="bg-[#3e2723] text-white px-6 py-8">
        <h2 className="text-center mb-2">Pre-Made Mixes</h2>
        <p className="text-center text-sm text-[#ffebee]">Our curated RTD collection</p>
      </div>

      {/* Filters */}
      <div className="px-4 py-4 bg-white border-b border-[#d7ccc8] sticky top-[72px] z-40">
        <div className="flex items-center gap-2 mb-3">
          <Filter className="w-4 h-4 text-[#5d4037]" />
          <span className="text-sm text-[#5d4037]">Filter by:</span>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2">
          {filters.map(filter => (
            <button
              key={filter.id}
              onClick={() => setSelectedFilter(filter.id)}
              className={`px-4 py-2 rounded-full text-sm whitespace-nowrap transition-all ${
                selectedFilter === filter.id
                  ? 'bg-[#d32f2f] text-white'
                  : 'bg-[#f8f5f0] text-[#5d4037] hover:bg-[#d7ccc8]'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      {/* Products Grid */}
      <div className="px-4 py-6">
        <p className="text-sm text-[#5d4037] mb-4">
          Showing {filteredProducts.length} {filteredProducts.length === 1 ? 'mix' : 'mixes'}
        </p>
        <div className="grid grid-cols-1 gap-6">
          {filteredProducts.map(product => (
            <div 
              key={product.id}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow"
            >
              <div 
                onClick={() => onViewProduct(product.id)}
                className="cursor-pointer"
              >
                <div className="relative">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-3 right-3 flex gap-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleLike(product.id);
                      }}
                      className={`p-2 rounded-full backdrop-blur-sm transition-colors ${
                        likedBrews.includes(product.id)
                          ? 'bg-[#d32f2f] text-white'
                          : 'bg-white/90 text-[#5d4037] hover:bg-white'
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${likedBrews.includes(product.id) ? 'fill-current' : ''}`} />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleSave(product.id);
                      }}
                      className={`p-2 rounded-full backdrop-blur-sm transition-colors ${
                        savedBrews.includes(product.id)
                          ? 'bg-[#d32f2f] text-white'
                          : 'bg-white/90 text-[#5d4037] hover:bg-white'
                      }`}
                    >
                      {savedBrews.includes(product.id) ? (
                        <BookmarkCheck className="w-4 h-4" />
                      ) : (
                        <Bookmark className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                  {product.specialOffer && (
                    <div className="absolute bottom-3 left-3">
                      <span className="bg-[#d32f2f] text-white text-xs px-3 py-1 rounded-full">
                        {product.specialOffer}
                      </span>
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="text-[#3e2723] mb-2">{product.name}</h3>
                  <p className="text-sm text-[#5d4037] mb-3">{product.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-3">
                    {product.flavorTags.map(tag => (
                      <span 
                        key={tag}
                        className="text-xs bg-[#f8f5f0] text-[#5d4037] px-3 py-1 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-[#d7ccc8]">
                    <div>
                      <span className="text-[#d32f2f] mr-2">₹{product.price}</span>
                      <span className="text-xs text-[#5d4037]">
                        {product.caffeineLevel} Caffeine
                      </span>
                    </div>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        onViewProduct(product.id);
                      }}
                      className="bg-[#d32f2f] text-white px-4 py-2 rounded-lg text-sm hover:bg-[#c62828] transition-colors"
                    >
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
