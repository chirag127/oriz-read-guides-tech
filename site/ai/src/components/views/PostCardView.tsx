import { Badge } from '@chirag127/oriz-ui/badge'
import { Card, CardContent } from '@chirag127/oriz-ui/card'

interface Props {
  href: string
  title: string
  description: string
  pillar: boolean
  categoryLabel?: string
  readingMinutes: number
  updatedLabel: string
}

export default function PostCardView({ href, title, description, pillar, categoryLabel, readingMinutes, updatedLabel }: Props) {
  return (
    <a href={href} className="block h-full rounded-xl focus-visible:outline-2 focus-visible:outline-ring">
      <Card size="sm" className="h-full hover:bg-muted">
        <CardContent className="gap-0">
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
            {pillar && <Badge>Complete guide</Badge>}
            {categoryLabel && <span>{categoryLabel}</span>}
            <span>{readingMinutes} min read</span>
            <span>Updated {updatedLabel}</span>
          </p>
          <h3 className="mt-2 text-lg font-semibold leading-snug">{title}</h3>
          <p className="mt-1 line-clamp-3 text-sm text-muted-foreground">{description}</p>
        </CardContent>
      </Card>
    </a>
  )
}
