const files = import.meta.glob(
  [
    '../assets/opening/*-[0-9]*.webp',
    '../assets/stores/*-[0-9]*.webp',
    '../assets/partner-logo/*-[0-9]*.webp',
  ],
  { eager: true, import: 'default', query: '?no-inline' },
)

const variants = Object.entries(files).map(([path, url]) => {
  const [, name, width] = path.match(/assets\/(.+)-(\d+)\.webp$/)
  return { name, url, width: Number(width) }
})

export function srcSet(name, full, fullWidth) {
  return variants
    .filter((variant) => variant.name === name)
    .concat({ url: full, width: fullWidth })
    .sort((a, b) => a.width - b.width)
    .map(({ url, width }) => `${url} ${width}w`)
    .join(', ')
}
