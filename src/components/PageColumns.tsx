import type { PageLayout } from '../lib/layouts'
import { columnWidthsCss, layoutSpec } from '../lib/layouts'
import MarkdownContent from './MarkdownContent'

type PageColumnsProps = {
  layout: PageLayout
  columns: [string, string, string]
  className?: string
}

export default function PageColumns({
  layout,
  columns,
  className = '',
}: PageColumnsProps) {
  const { columnCount, widths } = layoutSpec(layout)
  const cells = columns.slice(0, columnCount).filter((text) => text.length > 0)

  if (cells.length === 0) return null

  const gridStyle = {
    ['--section-columns' as string]: String(columnCount),
    ['--section-column-widths' as string]: columnWidthsCss(widths),
  }

  return (
    <div
      className={`page-columns content-section__grid content-section--cols-${columnCount}${className ? ` ${className}` : ''}`}
      style={gridStyle}
    >
      {columns.slice(0, columnCount).map((text, index) =>
        text ? (
          <div key={index} className="page-columns__column content-section__column">
            <MarkdownContent>{text}</MarkdownContent>
          </div>
        ) : null,
      )}
    </div>
  )
}
