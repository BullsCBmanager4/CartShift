import { useEffect, useState } from 'react';
import { ShoppingBag, Search, Menu, Plus, Minus } from 'lucide-react';
import { useCartStore } from '../../store/useCartStore';

// Mock data
const MOCK_PRODUCTS = [
  { id: '1', name: 'Premium Wireless Headphones', price: 299, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=500&q=80' },
  { id: '2', name: 'Minimalist Smartwatch', price: 199, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&q=80' },
  { id: '3', name: 'Ergonomic Keyboard', price: 149, image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=500&q=80' },
  { id: '4', name: 'Ultra-fast Powerbank', price: 59, image: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=500&q=80' },
];

const Storefront = () => {
  const [isTelegram, setIsTelegram] = useState(false);
  const cart = useCartStore();

  useEffect(() => {
    // Check if running inside Telegram WebApp
    // @ts-ignore
    if (window.Telegram?.WebApp) {
      setIsTelegram(true);
      // @ts-ignore
      const tg = window.Telegram.WebApp;
      tg.ready();
      tg.expand();
      
      // Setup MainButton
      if (cart.items.length > 0) {
        tg.MainButton.text = `Checkout ($${cart.total})`;
        tg.MainButton.show();
      } else {
        tg.MainButton.hide();
      }
    }
  }, [cart.items.length, cart.total]);

  const handleAddToCart = (product: any) => {
    cart.addItem({ productId: product.id, name: product.name, price: product.price, quantity: 1, imageUrl: product.image });
  };

  return (
    <div className={`min-h-screen bg-slate-50 text-slate-900 font-sans pb-24 ${isTelegram ? 'pt-0' : 'pt-16'}`}>
      {/* Header - Only show if NOT in Telegram (Telegram has its own native header) */}
      {!isTelegram && (
        <header className="fixed top-0 w-full bg-white/80 backdrop-blur-md border-b border-slate-200 z-50 px-4 h-16 flex items-center justify-between">
          <button className="p-2 -ml-2 text-slate-500"><Menu className="w-6 h-6" /></button>
          <span className="text-xl font-bold tracking-tight">TechStore</span>
          <div className="relative p-2 -mr-2">
            <ShoppingBag className="w-6 h-6 text-slate-700" />
            {cart.items.length > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-emerald-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                {cart.items.reduce((acc, item) => acc + item.quantity, 0)}
              </span>
            )}
          </div>
        </header>
      )}

      <main className="p-4 max-w-lg mx-auto">
        {/* Search */}
        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search products..." 
            className="w-full bg-white border border-slate-200 rounded-2xl py-3 pl-10 pr-4 shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
          />
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 gap-4">
          {MOCK_PRODUCTS.map((product) => {
            const inCart = cart.items.find(i => i.productId === product.id);
            
            return (
              <div key={product.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 flex flex-col">
                <div className="aspect-square bg-slate-100 relative overflow-hidden group">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-3 flex flex-col flex-1">
                  <h3 className="text-sm font-semibold leading-tight mb-1 line-clamp-2">{product.name}</h3>
                  <div className="mt-auto pt-2 flex items-center justify-between">
                    <span className="font-bold text-emerald-600">${product.price}</span>
                    
                    {inCart ? (
                      <div className="flex items-center gap-2 bg-slate-100 rounded-lg p-1">
                        <button 
                          onClick={() => cart.updateQuantity(inCart.id, inCart.quantity - 1)}
                          className="w-6 h-6 flex items-center justify-center bg-white rounded shadow-sm text-slate-600"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-medium w-3 text-center">{inCart.quantity}</span>
                        <button 
                          onClick={() => cart.updateQuantity(inCart.id, inCart.quantity + 1)}
                          className="w-6 h-6 flex items-center justify-center bg-emerald-500 rounded shadow-sm text-white"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    ) : (
                      <button 
                        onClick={() => handleAddToCart(product)}
                        className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center hover:bg-emerald-500 transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </main>

      {/* Web Floating Cart Button - Only show if NOT in Telegram */}
      {!isTelegram && cart.items.length > 0 && (
        <div className="fixed bottom-6 left-0 w-full px-4 z-50">
          <button className="w-full max-w-lg mx-auto bg-slate-900 text-white rounded-2xl py-4 font-semibold shadow-xl shadow-slate-900/20 flex justify-between px-6 hover:bg-slate-800 transition-colors active:scale-[0.98]">
            <span>Checkout</span>
            <span>${cart.total}</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default Storefront;
