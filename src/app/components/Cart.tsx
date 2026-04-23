import { ArrowLeft, Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';

interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

interface CartProps {
  items: CartItem[];
  onUpdateQuantity: (id: string, quantity: number) => void;
  onRemove: (id: string) => void;
  total: number;
  onBack: () => void;
}

export default function Cart({ items, onUpdateQuantity, onRemove, total, onBack }: CartProps) {
  const deliveryFee = total > 499 ? 0 : 40;
  const discount = items.length >= 2 ? total * 0.1 : 0;
  const finalTotal = total + deliveryFee - discount;

  const handleCheckout = () => {
    if (items.length === 0) {
      alert('Your cart is empty!');
      return;
    }
    alert('Checkout feature - Coming soon!\n\nYour order:\n' + 
      items.map(item => `${item.quantity}x ${item.name}`).join('\n') +
      `\n\nTotal: ₹${finalTotal.toFixed(2)}`
    );
  };

  return (
    <div className="pb-20">
      {/* Header */}
      <div className="sticky top-[72px] z-40 bg-white border-b border-[#d7ccc8] px-4 py-3">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-[#5d4037] hover:text-[#d32f2f]"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Continue Shopping</span>
        </button>
      </div>

      <div className="px-4 py-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-[#3e2723]">My Cart</h2>
          <span className="text-sm text-[#5d4037]">
            {items.length} {items.length === 1 ? 'item' : 'items'}
          </span>
        </div>

        {items.length === 0 ? (
          <div className="text-center py-16">
            <ShoppingBag className="w-16 h-16 text-[#d7ccc8] mx-auto mb-4" />
            <h3 className="text-[#3e2723] mb-2">Your Cart is Empty</h3>
            <p className="text-sm text-[#5d4037] mb-6">
              Explore our mood brews and add your favorites!
            </p>
            <button
              onClick={onBack}
              className="bg-[#d32f2f] text-white px-6 py-3 rounded-lg hover:bg-[#c62828] transition-colors"
            >
              Start Shopping
            </button>
          </div>
        ) : (
          <>
            {/* Cart Items */}
            <div className="space-y-4 mb-6">
              {items.map(item => (
                <div 
                  key={item.id}
                  className="bg-white rounded-xl shadow-md p-4"
                >
                  <div className="flex gap-4">
                    <img 
                      src={item.image} 
                      alt={item.name}
                      className="w-24 h-24 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h4 className="text-[#3e2723] mb-2">{item.name}</h4>
                      <div className="text-[#d32f2f] mb-3">₹{item.price}</div>
                      
                      <div className="flex items-center justify-between">
                        {/* Quantity Controls */}
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                            className="w-8 h-8 bg-[#f8f5f0] rounded-full flex items-center justify-center hover:bg-[#d7ccc8] transition-colors"
                          >
                            <Minus className="w-4 h-4 text-[#5d4037]" />
                          </button>
                          <span className="text-[#3e2723] min-w-[20px] text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                            className="w-8 h-8 bg-[#f8f5f0] rounded-full flex items-center justify-center hover:bg-[#d7ccc8] transition-colors"
                          >
                            <Plus className="w-4 h-4 text-[#5d4037]" />
                          </button>
                        </div>

                        {/* Remove Button */}
                        <button
                          onClick={() => onRemove(item.id)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Special Offers Banner */}
            {items.length >= 2 && (
              <div className="bg-gradient-to-r from-green-50 to-green-100 border-l-4 border-green-500 rounded-r-lg p-4 mb-6">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">🎉</span>
                  <div>
                    <h4 className="text-green-800">10% Discount Applied!</h4>
                    <p className="text-sm text-green-700">You're saving ₹{discount.toFixed(2)}</p>
                  </div>
                </div>
              </div>
            )}

            {total < 499 && total > 0 && (
              <div className="bg-gradient-to-r from-blue-50 to-blue-100 border-l-4 border-blue-500 rounded-r-lg p-4 mb-6">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">🚚</span>
                  <div>
                    <h4 className="text-blue-800">Add ₹{(499 - total).toFixed(2)} for Free Shipping</h4>
                    <p className="text-sm text-blue-700">Get free delivery on orders above ₹499</p>
                  </div>
                </div>
              </div>
            )}

            {/* Price Summary */}
            <div className="bg-[#f8f5f0] rounded-xl p-6">
              <h3 className="text-[#3e2723] mb-4">Order Summary</h3>
              
              <div className="space-y-3 mb-4">
                <div className="flex items-center justify-between text-[#5d4037]">
                  <span>Subtotal</span>
                  <span>₹{total.toFixed(2)}</span>
                </div>
                
                {discount > 0 && (
                  <div className="flex items-center justify-between text-green-600">
                    <span>Discount (10%)</span>
                    <span>-₹{discount.toFixed(2)}</span>
                  </div>
                )}
                
                <div className="flex items-center justify-between text-[#5d4037]">
                  <span>Delivery Fee</span>
                  {deliveryFee === 0 ? (
                    <span className="text-green-600">FREE</span>
                  ) : (
                    <span>₹{deliveryFee.toFixed(2)}</span>
                  )}
                </div>
                
                <div className="border-t border-[#d7ccc8] pt-3">
                  <div className="flex items-center justify-between text-[#3e2723]">
                    <span>Total</span>
                    <span className="text-[#d32f2f]">₹{finalTotal.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <button
                onClick={handleCheckout}
                className="w-full bg-gradient-to-r from-[#d32f2f] to-[#c62828] text-white py-4 rounded-lg hover:shadow-lg transition-all"
              >
                Proceed to Checkout
              </button>
            </div>

            {/* Additional Offers */}
            <div className="mt-6 bg-white rounded-xl p-6 shadow-md">
              <h4 className="text-[#3e2723] mb-3">Available Offers</h4>
              <div className="space-y-3">
                <div className="flex items-start gap-3 text-sm">
                  <span className="text-lg">🎁</span>
                  <div>
                    <p className="text-[#3e2723]">Buy 2, Get 10% Off</p>
                    <p className="text-xs text-[#8d6e63]">Applied automatically</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 text-sm">
                  <span className="text-lg">📦</span>
                  <div>
                    <p className="text-[#3e2723]">Free Shipping Above ₹499</p>
                    <p className="text-xs text-[#8d6e63]">Save on delivery costs</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 text-sm">
                  <span className="text-lg">⚡</span>
                  <div>
                    <p className="text-[#3e2723]">Buy 3, Get 15% Off</p>
                    <p className="text-xs text-[#8d6e63]">On select products</p>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
