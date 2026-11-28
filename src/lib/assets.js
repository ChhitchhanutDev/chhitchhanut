// Resolve filenames referenced in JSON data (e.g. "avatar.svg", "projects/mr-fixer.jpg")
// to bundled URLs. Paths are relative to src/assets/.
const files = import.meta.glob('../assets/**/*.{svg,png,jpg,jpeg,webp,gif,pdf}', {
  eager: true,
  query: '?url',
  import: 'default',
})

export function assetUrl(name) {
  if (!name) return undefined
  if (/^(https?:)?\/\//.test(name) || name.startsWith('/')) return name
  const url = files[`../assets/${name}`]
  if (!url && import.meta.env.DEV) console.warn(`[assets] "${name}" not found in src/assets/`)
  return url
}
