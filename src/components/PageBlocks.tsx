import type { PageBlock } from '../lib/pages'
import PageColumns from './PageColumns'

type PageBlocksProps = {
  blocks: PageBlock[]
}

export default function PageBlocks({ blocks }: PageBlocksProps) {
  if (blocks.length === 0) return null

  return (
    <div className="page-blocks">
      {blocks.map((block) => (
        <section key={block.id} className="page-blocks__item">
          <PageColumns layout={block.layout} columns={block.columns} />
        </section>
      ))}
    </div>
  )
}
