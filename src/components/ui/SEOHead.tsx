import { Helmet } from 'react-helmet-async'
import { SITE } from '@/constants'

interface SEOHeadProps {
  title?: string
  description?: string
  image?: string
  url?: string
  type?: string
}

export function SEOHead({
  title,
  description = "UMAL - O'zbekistonda premium erkaklar modasi. Xitoydan olib kelingan eng yaxshi sifatli kiyimlar.",
  image = '/og-image.jpg',
  url = SITE.url,
  type = 'website',
}: SEOHeadProps) {
  const fullTitle = title ? `${title} | ${SITE.name}` : `${SITE.name} — ${SITE.slogan}`

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content={type} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
    </Helmet>
  )
}
