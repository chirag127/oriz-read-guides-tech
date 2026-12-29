import { Fragment } from 'react'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@chirag127/oriz-ui/breadcrumb'

interface Props {
  items: { title: string; href?: string }[]
}

export default function CrumbsView({ items }: Props) {
  return (
    <Breadcrumb aria-label="Breadcrumb" className="mb-3">
      <BreadcrumbList>
        {items.map((c, i) => (
          <Fragment key={`${c.title}-${i}`}>
            {i > 0 && <BreadcrumbSeparator />}
            <BreadcrumbItem>
              {c.href && i < items.length - 1 ? (
                <BreadcrumbLink href={c.href}>{c.title}</BreadcrumbLink>
              ) : (
                <BreadcrumbPage>{c.title}</BreadcrumbPage>
              )}
            </BreadcrumbItem>
          </Fragment>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  )
}
