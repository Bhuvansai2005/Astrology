import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage, useRevealOnScroll } from '../hooks';
import OptimizedImage from './OptimizedImage';

export function Container({ children, className = '' }) {
  return (
    <div
      className={`w-[min(100%-34px,520px)] md:w-[min(1160px,calc(100%-48px))] mx-auto ${className}`}
    >
      {children}
    </div>
  );
}

export function Button({
  children,
  variant = 'primary',
  href,
  className = '',
  disabled = false,
  type = 'button',
  onClick,
  ...props
}) {
  const baseStyles =
    'inline-flex items-center gap-[17px] px-[21px] py-[14px] rounded-[2px] text-[11px] font-bold tracking-[0.04em] transition-all duration-250 cursor-pointer select-none active:scale-[0.98]';
  const hoverLift = disabled ? 'opacity-45 cursor-not-allowed' : 'hover:-translate-y-[3px] hover:shadow-md';
  const variants = {
    primary: 'bg-saffron text-white hover:bg-saffron-hover shadow-xs',
    outline: 'border border-white/55 text-white hover:bg-white hover:text-maroon',
    light: 'bg-cream-light text-maroon hover:bg-cream',
    'outline-dark': 'border border-maroon text-maroon hover:bg-maroon hover:text-white',
  };
  const combinedClass = `${baseStyles} ${hoverLift} ${variants[variant] || variants.primary} ${className}`;

  if (href) {
    const isExternal =
      href.startsWith('http') || href.startsWith('tel:') || href.startsWith('mailto:');
    if (isExternal) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onClick}
          className={combinedClass}
          {...props}
        >
          {children}
        </a>
      );
    }
    if (href.startsWith('#')) {
      return (
        <a href={href} className={combinedClass} onClick={onClick} {...props}>
          {children}
        </a>
      );
    }
    return (
      <Link to={href} className={combinedClass} onClick={onClick} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={combinedClass}
      {...props}
    >
      {children}
    </button>
  );
}

export function SectionKicker({ number, label, className = '' }) {
  return (
    <div
      className={`text-[10px] tracking-[0.2em] font-bold text-gold uppercase flex items-center gap-[10px] ${className}`}
    >
      {number && <span>{number}</span>}
      <span className="inline-block w-[34px] h-[1px] bg-current" aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}

export function CategoryCard({
  id,
  title,
  subtitle,
  _description,
  author,
  categoryLabel,
  price,
  imageUrl,
  onAddToCart,
}) {
  const [ref, isVisible] = useRevealOnScroll(0.05);
  const [isImgLoaded, setIsImgLoaded] = useState(false);
  const [isAdded, setIsAdded] = useState(false);
  const { t } = useLanguage();

  const handleAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (onAddToCart) {
      onAddToCart({ id, bookId: id, name: title, price, type: 'physical' });
      setIsAdded(true);
      setTimeout(() => setIsAdded(false), 1400);
    }
  };

  return (
    <article
      ref={ref}
      className={`group bg-white border border-line rounded-xs flex flex-col justify-between transition-all duration-300 hover:border-gold hover:shadow-card-hover hover:-translate-y-1.5 overflow-hidden ${
        isVisible ? 'animate-reveal-up' : 'opacity-0 translate-y-4'
      }`}
    >
      {/* 3:4 Fixed Aspect Ratio Image Container */}
      <Link
        to={id ? `/books/${id}` : '/books'}
        className="relative block w-full aspect-[3/4] bg-cream-light/60 overflow-hidden border-b border-line/70 select-none"
        aria-label={title}
      >
        {!isImgLoaded && (
          <div className="absolute inset-0 bg-gradient-to-r from-cream-light via-cream to-cream-light animate-pulse" />
        )}
        <OptimizedImage
          src={imageUrl}
          alt={title}
          width="240"
          height="320"
          loading="lazy"
          decoding="async"
          onLoad={() => setIsImgLoaded(true)}
          onError={() => setIsImgLoaded(true)}
          pictureClassName="absolute inset-0 block h-full w-full"
          className={`w-full h-full object-contain p-3 transition-transform duration-500 ease-out group-hover:scale-108 ${
            isImgLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
        {categoryLabel && (
          <span className="absolute top-2 left-2 bg-maroon/90 backdrop-blur-xs text-gold-light text-[9px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-xs shadow-xs">
            {categoryLabel}
          </span>
        )}
      </Link>

      {/* Book Content Container */}
      <div className="p-3 sm:p-4 flex flex-col flex-1 justify-between gap-2.5">
        <div>
          {/* Author / Lineage */}
          <p className="text-[10px] sm:text-[11px] font-sans font-medium text-gold uppercase tracking-wider truncate m-0">
            {author || 'ಆದ್ಯ ಪುಸ್ತಕ ಭಂಡಾರ'}
          </p>

          {/* Book Title limited strictly to 2 lines */}
          <Link
            to={id ? `/books/${id}` : '/books'}
            className="block text-maroon hover:text-saffron transition-colors mt-1"
          >
            <h3 className="m-0 font-serif font-semibold text-[13px] sm:text-[15px] leading-snug line-clamp-2 min-h-[2.5rem] sm:min-h-[2.75rem]">
              {title}
            </h3>
          </Link>

          {/* Optional Subtitle (English or Transliteration) truncated to 1 line */}
          {subtitle && (
            <p className="text-[10px] sm:text-[11px] font-sans text-muted truncate mt-0.5 mb-0">
              {subtitle}
            </p>
          )}
        </div>

        {/* Price and Add to Cart Section */}
        <div className="pt-2.5 border-t border-line/60 flex items-center justify-between gap-2 mt-auto">
          <div className="flex flex-col">
            <span className="text-[9px] text-muted uppercase font-bold tracking-wider">Price</span>
            <span className="font-serif font-bold text-sm sm:text-base text-maroon leading-none">
              ₹{price}
            </span>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            aria-label={`Add ${title} to cart`}
            className={`px-2.5 py-1.5 sm:px-3 sm:py-1.5 rounded-xs text-[10px] sm:text-xs font-semibold cursor-pointer transition-all duration-200 flex items-center gap-1 shrink-0 ${
              isAdded
                ? 'bg-green-700 text-white'
                : 'bg-maroon text-white hover:bg-maroon-dark active:scale-95 shadow-xs'
            }`}
          >
            {isAdded ? (
              <>
                <span>✓</span>
                <span className="hidden sm:inline">Added</span>
              </>
            ) : (
              <>
                <span>+</span>
                <span>{t.categories.addToCart}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}

export function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsVisible(window.scrollY > 500);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      className={`fixed right-6 bottom-24 w-[44px] h-[44px] border-0 bg-saffron hover:bg-saffron-hover hover:scale-110 active:scale-90 text-white text-[20px] transition-all duration-300 z-40 cursor-pointer flex items-center justify-center rounded-full shadow-[0_4px_16px_rgba(0,0,0,0.18)] hover:shadow-[0_6px_20px_rgba(191,99,44,0.35)] ${
        isVisible ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-3 pointer-events-none'
      }`}
    >
      ↑
    </button>
  );
}

