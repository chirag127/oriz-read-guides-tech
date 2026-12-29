import { Card, CardContent } from '@chirag127/oriz-ui/card'

interface Props {
  id: string
  term: string
  aliases?: string
  short: string
  detail: string
  guideHref?: string
}

export default function GlossaryCardView({ id, term, aliases, short, detail, guideHref }: Props) {
  return (
    <Card id={id} size="sm" className="h-full scroll-mt-4">
      <CardContent className="gap-1">
        <h2 className="text-lg font-semibold">
          {term}
          {aliases ? <span className="text-sm font-normal text-muted-foreground"> ({aliases})</span> : null}
        </h2>
        <p>{short}</p>
        <p className="text-sm text-muted-foreground">{detail}</p>
        {guideHref && (
          <p className="mt-1 text-sm">
            <a className="font-medium underline underline-offset-4" href={guideHref}>
              Read the guide
            </a>
          </p>
        )}
      </CardContent>
    </Card>
  )
}
