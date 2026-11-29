export default function OptimizedImage({ src, pictureClassName = '', ...imageProps }) {
  const webpSrc = /\.(?:jpe?g)$/i.test(src)
    ? src.replace(/\.(?:jpe?g)$/i, '.webp')
    : null;

  return (
    <picture className={pictureClassName}>
      {webpSrc && <source srcSet={webpSrc} type="image/webp" />}
      <img src={src} {...imageProps} />
    </picture>
  );
}
