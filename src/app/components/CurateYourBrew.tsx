import { useState } from 'react';
import { moods, timeOfDay, activities, preferences } from '../data/mockData';
import { Sparkles, RefreshCw, Share2, ShoppingCart, Bookmark } from 'lucide-react';

interface CurateYourBrewProps {
  onSave: (id: string) => void;
  savedBrews: string[];
  onAddToCart: (item: { id: string; name: string; price: number; image: string }) => void;
}

interface GeneratedBrew {
  id: string;
  title: string;
  base: string;
  description: string;
  flavorNotes: string[];
  image: string;
  price: number;
  caffeineLevel: string;
}

export default function CurateYourBrew({ onSave, savedBrews, onAddToCart }: CurateYourBrewProps) {
  const [step, setStep] = useState(1);
  const [selectedMood, setSelectedMood] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [selectedActivity, setSelectedActivity] = useState<string>('');
  const [selectedPreferences, setSelectedPreferences] = useState<string[]>([]);
  const [generatedBrew, setGeneratedBrew] = useState<GeneratedBrew | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const togglePreference = (prefId: string) => {
    setSelectedPreferences(prev =>
      prev.includes(prefId) ? prev.filter(p => p !== prefId) : [...prev, prefId]
    );
  };

  const generateBrew = () => {
    setIsGenerating(true);
    
    // Simulate AI generation
    setTimeout(() => {
      const mood = moods.find(m => m.id === selectedMood);
      const time = timeOfDay.find(t => t.id === selectedTime);
      const activity = activities.find(a => a.id === selectedActivity);

      // GenAI-style name generation based on inputs
      const brewNames = {
        'focused-morning-work': 'The Early Achiever',
        'bold-morning-gym': 'The Power Pump',
        'chill-evening-relax': 'The Sunset Soother',
        'energized-afternoon-work': 'The Midday Motivator',
        'sleepy-morning-commute': 'The Gentle Waker',
        'drained-anytime-work': 'The Reboot Brew',
        'romantic-evening-social': 'The Sweet Connection',
        'curious-afternoon-creative': 'The Innovation Elixir',
        'productive-morning-study': 'The Focus Formula',
        'flirty-evening-social': 'The Charm Charm'
      };

      const brewKey = `${selectedMood}-${selectedTime}-${selectedActivity}` as keyof typeof brewNames;
      const defaultName = 'The Mood Maestro';

      const descriptions = [
        `Crafted for those ${mood?.label.toLowerCase()} moments when you need ${activity?.label.toLowerCase()}.`,
        `Perfect for ${time?.label.toLowerCase()} ${activity?.label.toLowerCase()} sessions. ${mood?.description}.`,
        `Your ${mood?.label.toLowerCase()} companion for ${activity?.label.toLowerCase()}. Bold, smooth, and just right.`,
        `Designed to elevate your ${time?.label.toLowerCase()} with the perfect ${mood?.label.toLowerCase()} vibe.`
      ];

      const flavorProfiles = [
        ['Bold', 'Chocolatey', 'Ice-Cold'],
        ['Smooth', 'Creamy', 'Balanced'],
        ['Rich', 'Caramel', 'Velvety'],
        ['Intense', 'Dark', 'Strong'],
        ['Sweet', 'Vanilla', 'Dreamy'],
        ['Nutty', 'Hazelnut', 'Warm']
      ];

      const images = [
        'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&h=600&fit=crop'
      ];

      const caffeineLevels = selectedPreferences.includes('high-caffeine') 
        ? 'High' 
        : selectedPreferences.includes('low-caffeine')
        ? 'Low'
        : 'Medium';

      const brew: GeneratedBrew = {
        id: `curated-${Date.now()}`,
        title: brewNames[brewKey] || defaultName,
        base: 'Mocha + Cold Foam',
        description: descriptions[Math.floor(Math.random() * descriptions.length)],
        flavorNotes: flavorProfiles[Math.floor(Math.random() * flavorProfiles.length)],
        image: images[Math.floor(Math.random() * images.length)],
        price: 160,
        caffeineLevel: caffeineLevels
      };

      setGeneratedBrew(brew);
      setIsGenerating(false);
      setStep(4);
    }, 2000);
  };

  const handleRegenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      generateBrew();
    }, 1500);
  };

  const handleShare = () => {
    if (generatedBrew) {
      alert(`Sharing "${generatedBrew.title}" - Feature coming soon!`);
    }
  };

  const handleAddToCart = () => {
    if (generatedBrew) {
      onAddToCart({
        id: generatedBrew.id,
        name: generatedBrew.title,
        price: generatedBrew.price,
        image: generatedBrew.image
      });
      alert('Added to cart!');
    }
  };

  return (
    <div className="pb-20">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#d32f2f] to-[#c62828] text-white px-6 py-8">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Sparkles className="w-6 h-6" />
          <h2 className="text-center">Curate Your Mood Brew</h2>
        </div>
        <p className="text-center text-sm text-[#ffebee]">
          AI-powered personalization in {step > 3 ? '3' : step} steps
        </p>
      </div>

      {/* Progress Bar */}
      {step <= 3 && (
        <div className="px-4 py-4 bg-white">
          <div className="flex gap-2">
            {[1, 2, 3].map(s => (
              <div 
                key={s}
                className={`flex-1 h-2 rounded-full transition-all ${
                  s <= step ? 'bg-[#d32f2f]' : 'bg-[#d7ccc8]'
                }`}
              />
            ))}
          </div>
        </div>
      )}

      <div className="px-4 py-6">
        {/* Step 1: Choose Mood */}
        {step === 1 && (
          <div>
            <h3 className="text-[#3e2723] mb-4">How are you feeling?</h3>
            <div className="grid grid-cols-2 gap-4">
              {moods.map(mood => (
                <button
                  key={mood.id}
                  onClick={() => {
                    setSelectedMood(mood.id);
                    setStep(2);
                  }}
                  className={`relative overflow-hidden rounded-xl shadow-md hover:shadow-xl transition-all ${
                    selectedMood === mood.id ? 'ring-4 ring-[#d32f2f]' : ''
                  }`}
                >
                  <img 
                    src={mood.image} 
                    alt={mood.label}
                    className="w-full h-32 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-3 text-white">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">{mood.emoji}</span>
                      <span>{mood.label}</span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 2: Time & Activity */}
        {step === 2 && (
          <div>
            <h3 className="text-[#3e2723] mb-4">When and what?</h3>
            
            <div className="mb-6">
              <h4 className="text-[#5d4037] mb-3">Time of day</h4>
              <div className="flex flex-wrap gap-2">
                {timeOfDay.map(time => (
                  <button
                    key={time.id}
                    onClick={() => setSelectedTime(time.id)}
                    className={`px-4 py-2 rounded-lg text-sm transition-all ${
                      selectedTime === time.id
                        ? 'bg-[#d32f2f] text-white'
                        : 'bg-white text-[#5d4037] border-2 border-[#d7ccc8]'
                    }`}
                  >
                    {time.emoji} {time.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <h4 className="text-[#5d4037] mb-3">Activity</h4>
              <div className="flex flex-wrap gap-2">
                {activities.map(activity => (
                  <button
                    key={activity.id}
                    onClick={() => setSelectedActivity(activity.id)}
                    className={`px-4 py-2 rounded-lg text-sm transition-all ${
                      selectedActivity === activity.id
                        ? 'bg-[#d32f2f] text-white'
                        : 'bg-white text-[#5d4037] border-2 border-[#d7ccc8]'
                    }`}
                  >
                    {activity.emoji} {activity.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => setStep(3)}
              disabled={!selectedTime || !selectedActivity}
              className="w-full bg-[#d32f2f] text-white py-3 rounded-lg hover:bg-[#c62828] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Continue
            </button>
          </div>
        )}

        {/* Step 3: Preferences */}
        {step === 3 && (
          <div>
            <h3 className="text-[#3e2723] mb-2">Any preferences?</h3>
            <p className="text-sm text-[#5d4037] mb-4">(Optional)</p>
            
            <div className="flex flex-wrap gap-3 mb-6">
              {preferences.map(pref => (
                <button
                  key={pref.id}
                  onClick={() => togglePreference(pref.id)}
                  className={`px-4 py-2 rounded-lg text-sm transition-all ${
                    selectedPreferences.includes(pref.id)
                      ? 'bg-[#d32f2f] text-white'
                      : 'bg-white text-[#5d4037] border-2 border-[#d7ccc8]'
                  }`}
                >
                  {pref.emoji} {pref.label}
                </button>
              ))}
            </div>

            <button
              onClick={generateBrew}
              className="w-full bg-gradient-to-r from-[#d32f2f] to-[#c62828] text-white py-4 rounded-lg hover:shadow-lg transition-all flex items-center justify-center gap-2"
            >
              <Sparkles className="w-5 h-5" />
              Generate My Brew
            </button>

            <button
              onClick={() => setStep(2)}
              className="w-full mt-3 text-[#5d4037] py-3"
            >
              Back
            </button>
          </div>
        )}

        {/* Step 4: Generated Result */}
        {step === 4 && (
          <div>
            {isGenerating ? (
              <div className="text-center py-12">
                <Sparkles className="w-16 h-16 text-[#d32f2f] mx-auto mb-4 animate-pulse" />
                <h3 className="text-[#3e2723] mb-2">Creating your perfect brew...</h3>
                <p className="text-sm text-[#5d4037]">Our AI is crafting something special</p>
              </div>
            ) : generatedBrew && (
              <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                <div className="relative">
                  <img 
                    src={generatedBrew.image} 
                    alt={generatedBrew.title}
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute top-4 right-4">
                    <button
                      onClick={() => onSave(generatedBrew.id)}
                      className={`p-3 rounded-full backdrop-blur-sm transition-colors ${
                        savedBrews.includes(generatedBrew.id)
                          ? 'bg-[#d32f2f] text-white'
                          : 'bg-white/90 text-[#5d4037]'
                      }`}
                    >
                      <Bookmark className={`w-5 h-5 ${savedBrews.includes(generatedBrew.id) ? 'fill-current' : ''}`} />
                    </button>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-[#3e2723] mb-1">{generatedBrew.title}</h3>
                      <p className="text-sm text-[#5d4037]">{generatedBrew.base}</p>
                    </div>
                    <span className="text-[#d32f2f]">₹{generatedBrew.price}</span>
                  </div>

                  <p className="text-[#5d4037] mb-4">{generatedBrew.description}</p>

                  <div className="mb-4">
                    <h4 className="text-sm text-[#5d4037] mb-2">Flavor Notes:</h4>
                    <div className="flex flex-wrap gap-2">
                      {generatedBrew.flavorNotes.map(note => (
                        <span 
                          key={note}
                          className="text-sm bg-[#f8f5f0] text-[#5d4037] px-3 py-1 rounded-full"
                        >
                          {note}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mb-4 text-sm text-[#5d4037]">
                    <span className="bg-[#d32f2f]/10 text-[#d32f2f] px-3 py-1 rounded-full">
                      {generatedBrew.caffeineLevel} Caffeine
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={handleAddToCart}
                      className="flex items-center justify-center gap-2 bg-[#d32f2f] text-white py-3 rounded-lg hover:bg-[#c62828] transition-colors"
                    >
                      <ShoppingCart className="w-4 h-4" />
                      Add to Cart
                    </button>
                    <button
                      onClick={handleShare}
                      className="flex items-center justify-center gap-2 bg-white text-[#d32f2f] border-2 border-[#d32f2f] py-3 rounded-lg hover:bg-[#d32f2f] hover:text-white transition-colors"
                    >
                      <Share2 className="w-4 h-4" />
                      Share
                    </button>
                  </div>

                  <button
                    onClick={handleRegenerate}
                    className="w-full mt-3 flex items-center justify-center gap-2 text-[#5d4037] py-3 border-2 border-[#d7ccc8] rounded-lg hover:bg-[#f8f5f0] transition-colors"
                  >
                    <RefreshCw className="w-4 h-4" />
                    Regenerate
                  </button>

                  <button
                    onClick={() => {
                      setStep(1);
                      setSelectedMood('');
                      setSelectedTime('');
                      setSelectedActivity('');
                      setSelectedPreferences([]);
                      setGeneratedBrew(null);
                    }}
                    className="w-full mt-3 text-[#5d4037] py-3"
                  >
                    Start Over
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
