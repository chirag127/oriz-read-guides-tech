import { Alert, AlertDescription, AlertTitle } from '@chirag127/oriz-ui/alert'

interface Props {
  title?: string
  text: string
  className?: string
}

export default function NoticeView({ title, text, className }: Props) {
  return (
    <Alert role="note" className={className}>
      {title && <AlertTitle className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{title}</AlertTitle>}
      <AlertDescription className="text-base leading-relaxed text-foreground">{text}</AlertDescription>
    </Alert>
  )
}
