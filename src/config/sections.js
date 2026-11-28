// Single source of truth for page sections: order, anchor ids, nav labels and icons.
// The stage number on each section heading ("01", "02", …) comes from this order.
// To add a section: add it here, then map its id to a component in App.jsx.
export const SECTIONS = [
  { id: 'home', label: 'Home', icon: 'home' },
  { id: 'about', label: 'About', icon: 'user' },
  { id: 'experience', label: 'Experience', icon: 'briefcase' },
  { id: 'projects', label: 'Projects', icon: 'code' },
  { id: 'credentials', label: 'Certificates', icon: 'scroll' },
  { id: 'contact', label: 'Contact', icon: 'mail' },
]

export const SECTION_IDS = SECTIONS.map((s) => s.id)

/** "01"-style stage number; home is 00 so the first content section is 01. */
export const stageOf = (index) => String(index).padStart(2, '0')

/** Id of a section's <h2>, used for the section's aria-labelledby. */
export const headingId = (sectionId) => `${sectionId}-title`

/** Terminal-style path shown in title bars, e.g. filePath('projects', 'mr-fixer') → C:\PORTFOLIO\projects\mr-fixer. */
export const filePath = (...segments) => ['C:', 'PORTFOLIO', ...segments].join('\\')
