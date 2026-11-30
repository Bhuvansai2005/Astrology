import { useState, useEffect } from 'react';
import { LanguageContext, CartContext } from '../hooks';
import { translations } from '../locales';

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem('apb_language') || 'en';
    } catch {
      return 'en';
    }
  });
  const [showLanguagePrompt, setShowLanguagePrompt] = useState(() => {
    try {
      return !sessionStorage.getItem('apb_lang_prompt_dismissed');
    } catch {
      return true;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('apb_language', lang);
      document.documentElement.lang = lang;
    } catch {
      // Storage may be unavailable in private or restricted browser contexts.
    }
  }, [lang]);

  const selectLanguage = (nextLanguage) => {
    setLang(nextLanguage);
    try {
      localStorage.setItem('apb_language_selected', 'true');
      sessionStorage.setItem('apb_lang_prompt_dismissed', 'true');
    } catch {
      // Continue with the in-memory language selection.
    }
    setShowLanguagePrompt(false);
  };

  const toggleLanguage = () => {
    setLang((prev) => (prev === 'kn' ? 'en' : 'kn'));
    try {
      localStorage.setItem('apb_language_selected', 'true');
      sessionStorage.setItem('apb_lang_prompt_dismissed', 'true');
    } catch {
      // Continue with the in-memory language selection.
    }
  };

  const openLanguageModal = () => setShowLanguagePrompt(true);
  const closeLanguageModal = () => {
    try {
      sessionStorage.setItem('apb_lang_prompt_dismissed', 'true');
    } catch {
      // Closing the prompt should not block the rest of the interface.
    }
    setShowLanguagePrompt(false);
  };

  const t = translations[lang] || translations.kn;

  return (
    <LanguageContext.Provider
      value={{
        lang,
        setLanguage: selectLanguage,
        toggleLanguage,
        openLanguageModal,
        closeLanguageModal,
        t,
      }}
    >
      {children}
      {showLanguagePrompt && (
        <div
          className="fixed inset-0 z-[100] grid place-items-center bg-[#28120f]/70 px-4 backdrop-blur-sm animate-fade-in"
          role="dialog"
          aria-modal="true"
          aria-labelledby="language-selection-title"
          onClick={closeLanguageModal}
        >
          <div
            className="relative w-full max-w-sm border border-[#ded5c3] bg-white p-7 text-center shadow-[0_24px_70px_rgba(31,14,10,0.28)] md:p-9 animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeLanguageModal}
              className="absolute top-3 right-3 text-[#756a60] hover:text-[#591d1b] hover:scale-110 active:scale-90 text-lg font-bold p-1 leading-none cursor-pointer transition-transform"
              aria-label="Close language selection"
            >
              ✕
            </button>
            <span className="grid h-14 w-14 place-items-center rounded-full border border-[#b8995f] mx-auto mb-5 text-[#6f2623] font-serif text-2xl select-none" aria-hidden="true">
              ॐ
            </span>
            <h2
              id="language-selection-title"
              className="m-0 mb-2 font-serif text-2xl text-[#591d1b]"
            >
              Choose your language
            </h2>
            <p className="m-0 mb-1 text-sm text-[#756a60]">
              ನಿಮ್ಮ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ
            </p>
            <p className="m-0 mb-6 text-xs text-[#756a60]">
              Select a language to continue
            </p>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => selectLanguage('en')}
                className={`border border-[#591d1b] px-4 py-3 text-sm font-bold transition-all duration-200 active:scale-95 cursor-pointer ${
                  lang === 'en'
                    ? 'bg-[#591d1b] text-white shadow-sm'
                    : 'bg-white text-[#591d1b] hover:bg-[#591d1b]/10'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => selectLanguage('kn')}
                className={`border border-[#591d1b] px-4 py-3 text-sm font-bold transition-all duration-200 active:scale-95 cursor-pointer ${
                  lang === 'kn'
                    ? 'bg-[#591d1b] text-white shadow-sm'
                    : 'bg-white text-[#591d1b] hover:bg-[#591d1b]/10'
                }`}
              >
                ಕನ್ನಡ
              </button>
            </div>
          </div>
        </div>
      )}
    </LanguageContext.Provider>
  );
}

function sanitizeStoredCart(raw) {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((item) =>
      item &&
      typeof item === 'object' &&
      typeof item.name === 'string' &&
      item.name.trim()
    )
    .map((item) => {
      const numericPrice = Number(item.price);
      const numericQty = Number(item.quantity);
      const safePrice =
        Number.isFinite(numericPrice) && numericPrice >= 0
          ? Math.min(numericPrice, 100_000_000)
          : 0;
      const safeQty = Number.isFinite(numericQty) ? Math.max(1, Math.min(99, Math.floor(numericQty))) : 1;
      return {
        ...(typeof item.id === 'string' ? { id: item.id } : {}),
        ...(typeof item.bookId === 'string' ? { bookId: item.bookId } : {}),
        name: item.name.trim().slice(0, 200),
        price: safePrice,
        quantity: safeQty,
        type: item.type === 'digital' ? 'digital' : 'physical',
      };
    });
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('apb_cart');
      return saved ? sanitizeStoredCart(JSON.parse(saved)) : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem('apb_cart', JSON.stringify(cart));
    } catch {
      // Storage may be unavailable in private or restricted browser contexts.
    }
  }, [cart]);

  const addToCart = (item) => {
    if (!item || typeof item !== 'object') return;
    const name = typeof item.name === 'string' ? item.name.trim().slice(0, 200) : '';
    if (!name) return;

    const numericPrice = Number(item.price);
    const numericQuantity = Number(item.quantity);
    const safeItem = {
      ...item,
      name,
      price:
        Number.isFinite(numericPrice) && numericPrice >= 0
          ? Math.min(numericPrice, 100_000_000)
          : 0,
      quantity:
        Number.isFinite(numericQuantity)
          ? Math.max(1, Math.min(99, Math.floor(numericQuantity)))
          : 1,
      type: item.type === 'digital' ? 'digital' : 'physical',
    };

    setCart((prev) => {
      const existing = prev.find(
        (i) => (safeItem.id && i.id === safeItem.id) || i.name === safeItem.name
      );
      if (existing) {
        return prev.map((i) =>
          (safeItem.id && i.id === safeItem.id) || i.name === safeItem.name
            ? { ...i, quantity: Math.min(99, i.quantity + safeItem.quantity) }
            : i
        );
      }
      return [...prev, safeItem];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (name, delta) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.name === name) {
            const newQty = Math.min(99, item.quantity + delta);
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean)
    );
  };

  const removeFromCart = (name) => {
    setCart((prev) => prev.filter((item) => item.name !== name));
  };

  const clearCart = () => {
    setCart([]);
  };

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);
  const toggleCart = () => setIsCartOpen((prev) => !prev);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        isCartOpen,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        openCart,
        closeCart,
        toggleCart,
        totalItems,
        subtotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

