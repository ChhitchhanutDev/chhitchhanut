const isExternal = (href = '') => /^https?:\/\//.test(href)

/**
 * The one place link behaviour lives. External URLs open in a new tab by default
 * (pass `newTab` to force it, e.g. for local PDFs) and announce that to screen readers.
 */
export default function SmartLink({ href, newTab = isExternal(href), children, ...rest }) {
  return (
    <a href={href} {...(newTab && { target: '_blank', rel: 'noopener noreferrer' })} {...rest}>
      {children}
      {newTab && <span className="sr-only"> (opens in new tab)</span>}
    </a>
  )
}
