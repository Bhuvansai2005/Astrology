import { createContext, useContext, useEffect, useRef, useState } from 'react';

export const LanguageContext = createContext();
export const CartContext = createContext();

const revealObservers = new Map();
const revealTargets = new Map();

function observeRevealTarget(element, threshold, onVisible) {
  const normalizedThreshold = Math.min(threshold, 0.05);
  let observer = revealObservers.get(normalizedThreshold);

  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const target = revealTargets.get(entry.target);
          if (!target) return;

          target.onVisible();
          target.observer.unobserve(entry.target);
          revealTargets.delete(entry.target);
        });

        if (![...revealTargets.values()].some((target) => target.observer === observer)) {
          observer.disconnect();
          revealObservers.delete(normalizedThreshold);
        }
      },
      { threshold: normalizedThreshold, rootMargin: '80px 0px' }
    );
    revealObservers.set(normalizedThreshold, observer);
  }

  revealTargets.set(element, { observer, onVisible });
  observer.observe(element);

  return () => {
    observer.unobserve(element);
    revealTargets.delete(element);
    if (![...revealTargets.values()].some((target) => target.observer === observer)) {
      observer.disconnect();
      revealObservers.delete(normalizedThreshold);
    }
  };
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}

export function useRevealOnScroll(threshold = 0.01) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(
    () => typeof IntersectionObserver === 'undefined'
  );

  useEffect(() => {
    const element = ref.current;
    if (!element || typeof IntersectionObserver === 'undefined') return;
    return observeRevealTarget(element, threshold, () => setIsVisible(true));
  }, [threshold]);

  return [ref, isVisible];
}

