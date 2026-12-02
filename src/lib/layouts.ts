/** Decap layout select values for the three writing slots. */
export type PageLayout =
  | '1'
  | '1/2 1/2'
  | '1/3 2/3'
  | '2/3 1/3'
  | '1/3 1/3 1/3'

export type LayoutSpec = {
  columnCount: 1 | 2 | 3
  /** Percentage widths; length equals columnCount; sums to 100. */
  widths: number[]
}

const LAYOUTS: Record<PageLayout, LayoutSpec> = {
  '1': { columnCount: 1, widths: [100] },
  '1/2 1/2': { columnCount: 2, widths: [50, 50] },
  '1/3 2/3': { columnCount: 2, widths: [33.333, 66.667] },
  '2/3 1/3': { columnCount: 2, widths: [66.667, 33.333] },
  '1/3 1/3 1/3': { columnCount: 3, widths: [33.333, 33.333, 33.334] },
}

const VALID_LAYOUTS = new Set<string>(Object.keys(LAYOUTS))

export function isPageLayout(value: unknown): value is PageLayout {
  return typeof value === 'string' && VALID_LAYOUTS.has(value)
}

export function normalizeLayout(value: unknown): PageLayout {
  return isPageLayout(value) ? value : '1'
}

export function layoutSpec(layout: PageLayout): LayoutSpec {
  return LAYOUTS[layout]
}

/** CSS grid-template-columns value from percentage widths. */
export function columnWidthsCss(widths: number[]): string {
  return widths.map((width) => `minmax(0, ${width}fr)`).join(' ')
}
