import { products, testimonials } from '../data/mockData';
import { ArrowLeft, Heart, Bookmark, BookmarkCheck, ShoppingCart, Share2 } from 'lucide-react';

interface ProductDetailProps {
  productId: string;
  onAddToCart: (item: { id: string; name: string; price: number; image: string }) => void;
  onBack: () => void;
  isSaved: boolean;
  onToggleSave: () => void;
  isLiked: boolean;
  onToggleLike: () => void;
}

export default function ProductDetail({ 
  productId, 
  onAddToCart, 
  onBack,
  isSaved,
  onToggleSave,
  isLiked,
  onToggleLike
}: ProductDetailProps) {
  const product = products.find(p => p.id === productId);
  const productTestimonials = testimonials.filter(t => t.mixId === productId);

  if (!product) {
    return (
      <div className="text-center py-12">
        <p className="text-[#5d4037]">Product not found</p>
        <button onClick={onBack} className="text-[#d32f2f] mt-4">Go Back</button>
      </div>
    );
  }

  const handleAddToCart = () => {
    onAddToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image
    });
    alert('Added to cart!');
  };

  const handleShare = () => {
    alert('Share feature - Coming soon!');
  };

  // Mock user count who tried this
  const userCount = Math.floor(Math.random() * 100) + 50;

  return (
    <div className="pb-24">
      {/* Header with Back Button */}
      <div className="sticky top-[72px] z-40 bg-white border-b border-[#d7ccc8] px-4 py-3">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-[#5d4037] hover:text-[#d32f2f]"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back</span>
        </button>
      </div>

      {/* Product Image */}
      <div className="relative">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-80 object-cover"
        />
        <div className="absolute top-4 right-4 flex gap-2">
          <button
            onClick={onToggleLike}
            className={`p-3 rounded-full backdrop-blur-sm transition-colors ${
              isLiked
                ? 'bg-[#d32f2f] text-white'
                : 'bg-white/90 text-[#5d4037]'
            }`}
          >
            <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
          </button>
          <button
            onClick={onToggleSave}
            className={`p-3 rounded-full backdrop-blur-sm transition-colors ${
              isSaved
                ? 'bg-[#d32f2f] text-white'
                : 'bg-white/90 text-[#5d4037]'
            }`}
          >
            {isSaved ? (
              <BookmarkCheck className="w-5 h-5" />
            ) : (
              <Bookmark className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="bg-white px-6 py-6">
        <h2 className="text-[#3e2723] mb-2">{product.name}</h2>
        <p className="text-[#5d4037] mb-4">{product.description}</p>

        {/* Flavor Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {product.flavorTags.map(tag => (
            <span 
              key={tag}
              className="text-sm bg-[#f8f5f0] text-[#5d4037] px-3 py-1 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Caffeine Level */}
        <div className="flex items-center gap-3 mb-4">
          <span className="text-sm text-[#5d4037]">Caffeine Level:</span>
          <span className="bg-[#d32f2f]/10 text-[#d32f2f] px-3 py-1 rounded-full text-sm">
            {product.caffeineLevel}
          </span>
        </div>

        {/* Dietary Tags */}
        {(product.isDairyFree || product.isSugarFree) && (
          <div className="flex gap-2 mb-4">
            {product.isDairyFree && (
              <span className="text-sm bg-green-100 text-green-800 px-3 py-1 rounded-full">
                🥥 Dairy-Free
              </span>
            )}
            {product.isSugarFree && (
              <span className="text-sm bg-blue-100 text-blue-800 px-3 py-1 rounded-full">
                🚫 Sugar-Free
              </span>
            )}
          </div>
        )}
      </div>

      {/* Ingredients */}
      <div className="bg-[#f8f5f0] px-6 py-6">
        <h3 className="text-[#3e2723] mb-3">Ingredients</h3>
        <ul className="space-y-2">
          {product.ingredients.map((ingredient, index) => (
            <li key={index} className="text-[#5d4037] flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-[#d32f2f] rounded-full" />
              {ingredient}
            </li>
          ))}
        </ul>
      </div>

      {/* Pricing & Offer */}
      <div className="bg-white px-6 py-6">
        <div className="flex items-center justify-between mb-3">
          <div>
            <span className="text-xs text-[#5d4037]">Price</span>
            <div className="text-[#d32f2f] mt-1">₹{product.price}</div>
          </div>
          {product.specialOffer && (
            <div className="bg-gradient-to-r from-[#d32f2f] to-[#ff6f00] text-white px-4 py-2 rounded-lg text-sm">
              🎉 {product.specialOffer}
            </div>
          )}
        </div>
      </div>

      {/* People Who Tried This */}
      <div className="bg-[#f8f5f0] px-6 py-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-[#3e2723]">People Who Tried This</h3>
          <span className="text-sm text-[#5d4037]">{userCount}+ people</span>
        </div>
        
        {productTestimonials.length > 0 ? (
          <div className="space-y-4">
            {productTestimonials.map(testimonial => (
              <div key={testimonial.id} className="bg-white rounded-xl p-4">
                <div className="flex items-start gap-3">
                  <img 
                    src={testimonial.avatar} 
                    alt={testimonial.userName}
                    className="w-12 h-12 rounded-full"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[#3e2723]">{testimonial.userName}</span>
                      <span className="text-sm">{testimonial.countryFlag}</span>
                    </div>
                    <p className="text-sm text-[#5d4037] italic mb-2">"{testimonial.text}"</p>
                    <span className="text-xs text-[#8d6e63]">{testimonial.createdAt}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl p-6 text-center">
            <p className="text-sm text-[#5d4037]">Be the first to leave a testimonial!</p>
          </div>
        )}
      </div>

      {/* Global Users Preview */}
      <div className="bg-white px-6 py-6">
        <h3 className="text-[#3e2723] mb-3">Loved Worldwide</h3>
        <div className="flex -space-x-2">
          {['🇮🇳', '🇺🇸', '🇰🇷', '🇧🇷', '🇸🇬', '🇮🇹', '🇯🇵', '🇬🇧'].map((flag, i) => (
            <div 
              key={i}
              className="w-10 h-10 rounded-full bg-gradient-to-br from-[#d7ccc8] to-[#bcaaa4] flex items-center justify-center border-2 border-white text-lg"
            >
              {flag}
            </div>
          ))}
          <div className="w-10 h-10 rounded-full bg-[#d32f2f] flex items-center justify-center border-2 border-white text-white text-xs">
            +{userCount}
          </div>
        </div>
      </div>

      {/* Fixed Bottom Actions */}
      <div className="fixed bottom-16 left-0 right-0 bg-white border-t border-[#d7ccc8] px-4 py-4 shadow-lg">
        <div className="max-w-md mx-auto grid grid-cols-3 gap-3">
          <button
            onClick={handleShare}
            className="flex items-center justify-center gap-2 bg-[#f8f5f0] text-[#5d4037] py-3 rounded-lg hover:bg-[#d7ccc8] transition-colors"
          >
            <Share2 className="w-4 h-4" />
            <span className="text-sm">Share</span>
          </button>
          <button
            onClick={handleAddToCart}
            className="col-span-2 flex items-center justify-center gap-2 bg-gradient-to-r from-[#d32f2f] to-[#c62828] text-white py-3 rounded-lg hover:shadow-lg transition-all"
          >
            <ShoppingCart className="w-4 h-4" />
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
