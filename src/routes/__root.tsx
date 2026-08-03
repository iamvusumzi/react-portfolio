import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
import { TanStackDevtools } from '@tanstack/react-devtools'

import appCss from '../styles.css?url'

const siteUrl = 'https://iamvusumzi.com'

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Vusumzi Msengana',
  alternateName: 'iamvusumzi',
  url: siteUrl,
  image: `${siteUrl}/og-image.png`,
  jobTitle: 'Software Engineer & Founder',
  worksFor: {
    '@type': 'Organization',
    name: "Let's Build Tech",
    url: 'https://letsbuildtech.co.za',
  },
  alumniOf: {
    '@type': 'EducationalOrganization',
    name: 'University of the Western Cape',
  },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Cape Town',
    addressRegion: 'Western Cape',
    addressCountry: 'ZA',
  },
  sameAs: [
    'https://github.com/iamvusumzi',
    'https://linkedin.com/in/vusumzi-msengana',
    'https://twitter.com/iamvusumzi',
  ],
  knowsAbout: [
    'Software Engineering',
    'Cloud Architecture',
    'Amazon Web Services (AWS)',
    'Artificial Intelligence',
    'Python',
    'TypeScript',
    'React',
    'Java',
    'Spring Boot',
    'PostgreSQL',
    'Full-Stack Development',
  ],
}

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Vusumzi Msengana — Portfolio',
  url: siteUrl,
  author: {
    '@type': 'Person',
    name: 'Vusumzi Msengana',
  },
  description:
    'Personal portfolio and engineering showcase of Vusumzi Msengana, Software Engineer & AI Systems Builder based in Cape Town, South Africa.',
}

const profilePageSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  dateCreated: '2026-01-01T00:00:00Z',
  dateModified: '2026-08-03T00:00:00Z',
  mainEntity: {
    '@type': 'Person',
    name: 'Vusumzi Msengana',
    alternateName: 'iamvusumzi',
    description:
      'Software engineer and founder based in Cape Town, South Africa. Building cloud-native applications, AI-powered platforms, and scalable software products. Formerly SDE at Amazon AWS.',
  },
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'Vusumzi Msengana — Software Engineer & AI Builder',
      },
      {
        name: 'description',
        content:
          'Software engineer and founder based in Cape Town, South Africa. Ex-AWS SDE specializing in scalable cloud applications, AI systems, and software products like BidCure & JobHunter.',
      },
      {
        name: 'keywords',
        content:
          'Vusumzi Msengana, Software Engineer, AWS SDE, Cape Town, South Africa, Full Stack Developer, AI Builder, BidCure, JobHunter, React, TypeScript, Python, Java, Cloud Computing',
      },
      {
        name: 'author',
        content: 'Vusumzi Msengana',
      },
      {
        name: 'robots',
        content: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
      },
      {
        name: 'theme-color',
        content: '#0f172a',
      },
      // Open Graph
      {
        property: 'og:type',
        content: 'website',
      },
      {
        property: 'og:site_name',
        content: 'Vusumzi Msengana Portfolio',
      },
      {
        property: 'og:title',
        content: 'Vusumzi Msengana — Software Engineer & AI Builder',
      },
      {
        property: 'og:description',
        content:
          'Ex-AWS SDE building scalable cloud platforms, AI engines, and software products in Cape Town, South Africa.',
      },
      {
        property: 'og:url',
        content: siteUrl,
      },
      {
        property: 'og:image',
        content: `${siteUrl}/og-image.png`,
      },
      {
        property: 'og:image:width',
        content: '1200',
      },
      {
        property: 'og:image:height',
        content: '630',
      },
      {
        property: 'og:image:alt',
        content: 'Vusumzi Msengana — Software Engineer & AI Builder',
      },
      {
        property: 'og:locale',
        content: 'en_US',
      },
      // Twitter Card
      {
        name: 'twitter:card',
        content: 'summary_large_image',
      },
      {
        name: 'twitter:site',
        content: '@iamvusumzi',
      },
      {
        name: 'twitter:creator',
        content: '@iamvusumzi',
      },
      {
        name: 'twitter:title',
        content: 'Vusumzi Msengana — Software Engineer & AI Builder',
      },
      {
        name: 'twitter:description',
        content:
          'Ex-AWS SDE building scalable cloud platforms, AI engines, and software products in Cape Town, South Africa.',
      },
      {
        name: 'twitter:image',
        content: `${siteUrl}/og-image.png`,
      },
    ],
    links: [
      {
        rel: 'canonical',
        href: siteUrl,
      },
      {
        rel: 'icon',
        type: 'image/svg+xml',
        href: '/favicon.svg',
      },
      {
        rel: 'stylesheet',
        href: appCss,
      },
    ],
    scripts: [
      {
        type: 'application/ld+json',
        children: JSON.stringify(personSchema),
      },
      {
        type: 'application/ld+json',
        children: JSON.stringify(websiteSchema),
      },
      {
        type: 'application/ld+json',
        children: JSON.stringify(profilePageSchema),
      },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <TanStackDevtools
          config={{
            position: 'bottom-right',
          }}
          plugins={[
            {
              name: 'Tanstack Router',
              render: <TanStackRouterDevtoolsPanel />,
            },
          ]}
        />
        <Scripts />
      </body>
    </html>
  )
}

