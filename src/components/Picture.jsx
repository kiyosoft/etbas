/** Responsive photo: the browser picks AVIF or WebP at the width it needs. */
export default function Picture({ image, alt = '', sizes = '100vw', eager = false, style }) {
  return (
    <picture>
      {Object.entries(image.sources).map(([format, srcSet]) => (
        <source key={format} type={`image/${format}`} srcSet={srcSet} sizes={sizes} />
      ))}
      <img src={image.img.src} width={image.img.w} height={image.img.h} alt={alt} style={style}
        loading={eager ? 'eager' : 'lazy'} decoding="async" />
    </picture>
  )
}
