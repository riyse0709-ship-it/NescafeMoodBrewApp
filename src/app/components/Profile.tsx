import { products } from '../data/mockData';
import { User, Mail, MapPin, Heart, Bookmark, LogIn, Settings, Award } from 'lucide-react';

interface ProfileProps {
  isLoggedIn: boolean;
  onLogin: () => void;
  savedBrews: string[];
  onViewProduct: (id: string) => void;
}

export default function Profile({ isLoggedIn, onLogin, savedBrews, onViewProduct }: ProfileProps) {
  // Mock user data
  const mockUser = {
    name: 'Coffee Enthusiast',
    email: 'coffee.lover@example.com',
    location: 'Mumbai, India',
    avatar: 'https://i.pravatar.cc/150?img=12',
    joinDate: 'November 2024',
    stats: {
      savedBrews: savedBrews.length,
      createdBrews: 5,
      likes: 23
    }
  };

  const savedProducts = products.filter(p => savedBrews.includes(p.id));

  if (!isLoggedIn) {
    return (
      <div className="pb-20">
        {/* Login Prompt */}
        <div className="min-h-[calc(100vh-140px)] flex flex-col items-center justify-center px-6">
          <div className="text-center max-w-sm">
            <div className="w-24 h-24 bg-gradient-to-br from-[#d32f2f] to-[#c62828] rounded-full flex items-center justify-center mx-auto mb-6">
              <User className="w-12 h-12 text-white" />
            </div>
            <h2 className="text-[#3e2723] mb-3">Join the Mood Brew Community</h2>
            <p className="text-[#5d4037] mb-6">
              Save your favorite brews, create personalized mixes, and connect with coffee lovers worldwide
            </p>
            <button
              onClick={onLogin}
              className="w-full bg-gradient-to-r from-[#d32f2f] to-[#c62828] text-white py-4 rounded-lg hover:shadow-lg transition-all flex items-center justify-center gap-2 mb-3"
            >
              <LogIn className="w-5 h-5" />
              Sign In / Sign Up
            </button>
            <p className="text-xs text-[#8d6e63]">
              By continuing, you agree to our Terms & Privacy Policy
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-20">
      {/* Profile Header */}
      <div className="bg-gradient-to-br from-[#3e2723] to-[#5d4037] text-white px-6 py-8">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-4">
            <img 
              src={mockUser.avatar} 
              alt={mockUser.name}
              className="w-20 h-20 rounded-full border-4 border-white/20"
            />
            <div>
              <h2 className="mb-1">{mockUser.name}</h2>
              <p className="text-sm text-[#ffebee] flex items-center gap-1">
                <MapPin className="w-3 h-3" />
                {mockUser.location}
              </p>
            </div>
          </div>
          <button className="p-2 hover:bg-white/10 rounded-lg transition-colors">
            <Settings className="w-5 h-5" />
          </button>
        </div>
        
        <div className="flex items-center gap-2 text-sm text-[#ffebee] mb-4">
          <Mail className="w-4 h-4" />
          {mockUser.email}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mt-6">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 text-center">
            <div className="text-xl mb-1">{mockUser.stats.savedBrews}</div>
            <div className="text-xs text-[#ffebee]">Saved</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 text-center">
            <div className="text-xl mb-1">{mockUser.stats.createdBrews}</div>
            <div className="text-xs text-[#ffebee]">Created</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 text-center">
            <div className="text-xl mb-1">{mockUser.stats.likes}</div>
            <div className="text-xs text-[#ffebee]">Likes</div>
          </div>
        </div>
      </div>

      {/* Member Badge */}
      <div className="px-6 py-4 bg-gradient-to-r from-[#d32f2f]/10 to-[#ff6f00]/10 border-l-4 border-[#d32f2f] mx-4 my-4 rounded-r-lg">
        <div className="flex items-center gap-3">
          <Award className="w-8 h-8 text-[#d32f2f]" />
          <div>
            <h4 className="text-[#3e2723] mb-1">Coffee Connoisseur</h4>
            <p className="text-xs text-[#5d4037]">Member since {mockUser.joinDate}</p>
          </div>
        </div>
      </div>

      {/* Saved Brews */}
      <div className="px-6 py-6">
        <div className="flex items-center gap-2 mb-4">
          <Bookmark className="w-5 h-5 text-[#d32f2f]" />
          <h3 className="text-[#3e2723]">My Saved Brews</h3>
        </div>

        {savedProducts.length > 0 ? (
          <div className="space-y-4">
            {savedProducts.map(product => (
              <div 
                key={product.id}
                onClick={() => onViewProduct(product.id)}
                className="flex gap-4 bg-white rounded-xl p-4 shadow-md cursor-pointer hover:shadow-lg transition-shadow"
              >
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-20 h-20 object-cover rounded-lg"
                />
                <div className="flex-1">
                  <h4 className="text-[#3e2723] mb-1">{product.name}</h4>
                  <p className="text-sm text-[#5d4037] mb-2 line-clamp-2">{product.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-[#d32f2f]">₹{product.price}</span>
                    <span className="text-xs bg-[#d32f2f]/10 text-[#d32f2f] px-2 py-1 rounded-full">
                      {product.caffeineLevel}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl p-8 text-center shadow-md">
            <Bookmark className="w-12 h-12 text-[#d7ccc8] mx-auto mb-3" />
            <h4 className="text-[#3e2723] mb-2">No Saved Brews Yet</h4>
            <p className="text-sm text-[#5d4037]">
              Start exploring and save your favorite brews!
            </p>
          </div>
        )}
      </div>

      {/* Created Brews */}
      <div className="px-6 py-6 bg-[#f8f5f0]">
        <div className="flex items-center gap-2 mb-4">
          <Heart className="w-5 h-5 text-[#d32f2f]" />
          <h3 className="text-[#3e2723]">My Created Brews</h3>
        </div>

        <div className="bg-white rounded-xl p-8 text-center shadow-md">
          <div className="text-4xl mb-3">✨</div>
          <h4 className="text-[#3e2723] mb-2">Your Creations</h4>
          <p className="text-sm text-[#5d4037] mb-4">
            Brews you've curated will appear here
          </p>
          <button className="bg-gradient-to-r from-[#d32f2f] to-[#c62828] text-white px-6 py-2 rounded-lg text-sm hover:shadow-lg transition-all">
            Create Your First Brew
          </button>
        </div>
      </div>

      {/* Activity */}
      <div className="px-6 py-6">
        <h3 className="text-[#3e2723] mb-4">Recent Activity</h3>
        <div className="space-y-3">
          <div className="flex items-center gap-3 text-sm">
            <div className="w-2 h-2 bg-[#d32f2f] rounded-full" />
            <span className="text-[#5d4037]">Saved Riyse & Brew Co. Creamy Latte</span>
            <span className="text-xs text-[#8d6e63] ml-auto">2 hours ago</span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <div className="w-2 h-2 bg-[#d32f2f] rounded-full" />
            <span className="text-[#5d4037]">Created "The Morning Hustle"</span>
            <span className="text-xs text-[#8d6e63] ml-auto">1 day ago</span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <div className="w-2 h-2 bg-[#d32f2f] rounded-full" />
            <span className="text-[#5d4037]">Liked Riyse & Brew Co. Rich Mocha</span>
            <span className="text-xs text-[#8d6e63] ml-auto">2 days ago</span>
          </div>
        </div>
      </div>
    </div>
  );
}