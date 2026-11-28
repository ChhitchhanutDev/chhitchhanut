// How a project's `live` link is labelled, keyed by its `liveType` (default "website").
export const LIVE_LINK = {
  website: { short: 'Live', long: 'Visit Website' },
  figma: { short: 'Design', long: 'View in Figma' },
}

export const liveLink = (project) => LIVE_LINK[project.liveType] ?? LIVE_LINK.website
