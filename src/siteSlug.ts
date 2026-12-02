/**
 * Clone checklist: rename this value everywhere it drives paths.
 * Also update package.json name, VITE_BASE / workflow, Decap backend.repo,
 * and the matching folders on agdforms (`/{siteSlug}/` + `/{siteSlug}-cms/`).
 */
export const siteSlug = 'agdghpagestemplate' as const

export const cmsPath = `/${siteSlug}-cms/`
export const formPath = `/${siteSlug}/`
export const formName = `${siteSlug}-contact`
export const cmsUrl = `https://agdforms.netlify.app${cmsPath}`
export const formHost = 'https://agdforms.netlify.app'
