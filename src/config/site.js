export const OFFICIAL_ORIGIN = 'https://saturnino.app'
export const LEGACY_ORIGIN = 'https://saturnino-app.vercel.app'

export function isLegacyHostname(hostname) {
  return hostname === new URL(LEGACY_ORIGIN).hostname
}
