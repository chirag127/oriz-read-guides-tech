import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@chirag127/oriz-ui/card'

interface Props {
  href: string
  title: string
  description?: string
  meta: string
}

export default function CardLinkView({ href, title, description, meta }: Props) {
  return (
    <a href={href} className="block h-full rounded-xl focus-visible:outline-2 focus-visible:outline-ring">
      <Card size="sm" className="h-full hover:bg-muted">
        <CardHeader>
          <CardTitle className="text-lg font-semibold">{title}</CardTitle>
          {description && <CardDescription className="line-clamp-2">{description}</CardDescription>}
        </CardHeader>
        <CardContent>
          <p className="text-xs text-muted-foreground">{meta}</p>
        </CardContent>
      </Card>
    </a>
  )
}
