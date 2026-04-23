import { useState } from 'react';
import { Home, Coffee, Sparkles, TrendingUp, User, ShoppingCart } from 'lucide-react';
import HomePage from './components/HomePage';
import PreMadeMixes from './components/PreMadeMixes';
import CurateYourBrew from './components/CurateYourBrew';
import TrendingNow from './components/TrendingNow';
import Profile from './components/Profile';
import ProductDetail from './components/ProductDetail';
import Cart from './components/Cart';

type Page = 'home' | 'premade' | 'curate' | 'trending' | 'profile' | 'product' | 'cart';

interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [savedBrews, setSavedBrews] = useState<string[]>([]);
  const [likedBrews, setLikedBrews] = useState<string[]>([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const addToCart = (item: Omit<CartItem, 'quantity'>) => {
    setCartItems(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(id);
      return;
    }
    setCartItems(prev => prev.map(item => item.id === id ? { ...item, quantity } : item));
  };

  const toggleSave = (id: string) => {
    setSavedBrews(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const toggleLike = (id: string) => {
    setLikedBrews(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const viewProduct = (id: string) => {
    setSelectedProduct(id);
    setCurrentPage('product');
  };

  const cartTotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#f8f5f0]">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#3e2723] text-white shadow-lg">
        <div className="max-w-md mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="bg-[#d32f2f] rounded-full p-2">
                <Coffee className="w-6 h-6" />
              </div>
              <div>
                <h1 className="tracking-tight">RIYSE & BREW CO.</h1>
                <p className="text-xs text-[#ffebee]">Mood Brew</p>
              </div>
            </div>
            <button 
              onClick={() => setCurrentPage('cart')}
              className="relative p-2 hover:bg-[#4e342e] rounded-lg transition-colors"
            >
              <ShoppingCart className="w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#d32f2f] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-md mx-auto min-h-[calc(100vh-140px)]">
        {currentPage === 'home' && (
          <HomePage 
            onNavigate={setCurrentPage}
            onViewProduct={viewProduct}
            savedBrews={savedBrews}
            onToggleSave={toggleSave}
          />
        )}
        {currentPage === 'premade' && (
          <PreMadeMixes 
            onViewProduct={viewProduct}
            savedBrews={savedBrews}
            onToggleSave={toggleSave}
            likedBrews={likedBrews}
            onToggleLike={toggleLike}
          />
        )}
        {currentPage === 'curate' && (
          <CurateYourBrew 
            onSave={toggleSave}
            savedBrews={savedBrews}
            onAddToCart={addToCart}
          />
        )}
        {currentPage === 'trending' && (
          <TrendingNow 
            onViewProduct={viewProduct}
            likedBrews={likedBrews}
            onToggleLike={toggleLike}
          />
        )}
        {currentPage === 'profile' && (
          <Profile 
            isLoggedIn={isLoggedIn}
            onLogin={() => setIsLoggedIn(true)}
            savedBrews={savedBrews}
            onViewProduct={viewProduct}
          />
        )}
        {currentPage === 'product' && selectedProduct && (
          <ProductDetail 
            productId={selectedProduct}
            onAddToCart={addToCart}
            onBack={() => setCurrentPage('home')}
            isSaved={savedBrews.includes(selectedProduct)}
            onToggleSave={() => toggleSave(selectedProduct)}
            isLiked={likedBrews.includes(selectedProduct)}
            onToggleLike={() => toggleLike(selectedProduct)}
          />
        )}
        {currentPage === 'cart' && (
          <Cart 
            items={cartItems}
            onUpdateQuantity={updateQuantity}
            onRemove={removeFromCart}
            total={cartTotal}
            onBack={() => setCurrentPage('home')}
          />
        )}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-[#d7ccc8] shadow-lg">
        <div className="max-w-md mx-auto grid grid-cols-5 gap-1">
          <button
            onClick={() => setCurrentPage('home')}
            className={`flex flex-col items-center py-3 px-2 ${
              currentPage === 'home' ? 'text-[#d32f2f]' : 'text-[#5d4037]'
            }`}
          >
            <Home className="w-5 h-5" />
            <span className="text-xs mt-1">Home</span>
          </button>
          <button
            onClick={() => setCurrentPage('premade')}
            className={`flex flex-col items-center py-3 px-2 ${
              currentPage === 'premade' ? 'text-[#d32f2f]' : 'text-[#5d4037]'
            }`}
          >
            <Coffee className="w-5 h-5" />
            <span className="text-xs mt-1">Mixes</span>
          </button>
          <button
            onClick={() => setCurrentPage('curate')}
            className={`flex flex-col items-center py-3 px-2 ${
              currentPage === 'curate' ? 'text-[#d32f2f]' : 'text-[#5d4037]'
            }`}
          >
            <Sparkles className="w-5 h-5" />
            <span className="text-xs mt-1">Curate</span>
          </button>
          <button
            onClick={() => setCurrentPage('trending')}
            className={`flex flex-col items-center py-3 px-2 ${
              currentPage === 'trending' ? 'text-[#d32f2f]' : 'text-[#5d4037]'
            }`}
          >
            <TrendingUp className="w-5 h-5" />
            <span className="text-xs mt-1">Trending</span>
          </button>
          <button
            onClick={() => setCurrentPage('profile')}
            className={`flex flex-col items-center py-3 px-2 ${
              currentPage === 'profile' ? 'text-[#d32f2f]' : 'text-[#5d4037]'
            }`}
          >
            <User className="w-5 h-5" />
            <span className="text-xs mt-1">Profile</span>
          </button>
        </div>
      </nav>
    </div>
  );
}