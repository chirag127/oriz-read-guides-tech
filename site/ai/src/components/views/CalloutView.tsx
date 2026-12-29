import type { ReactNode } from 'react'
import { Alert, AlertDescription, AlertTitle } from '@chirag127/oriz-ui/alert'

interface Props {
  title?: string
  tone: string
  children?: ReactNode
}

export default function CalloutView({ title, tone, children }: Props) {
  return (
    <Alert role="note" className={`not-prose my-6 ${tone}`}>
      {title && <AlertTitle className="font-semibold">{title}</AlertTitle>}
      <AlertDescription className="text-base text-foreground [&_p+p]:mt-2.5">{children}</AlertDescription>
    </Alert>
  )
}
