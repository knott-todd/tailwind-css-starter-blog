import { Authors, allAuthors } from 'contentlayer/generated'
import { MDXLayoutRenderer } from 'pliny/mdx-components'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({ title: 'Goals' })

export default function Page() {
  const goals = allAuthors.find((p) => p.slug === 'goals') as Authors

  return (
    <div className="divide-y divide-gray-200 dark:divide-gray-700">
      <div className="space-y-2 pt-6 pb-8 md:space-y-5">
        <h1 className="text-3xl leading-9 font-extrabold tracking-tight text-gray-900 sm:text-4xl sm:leading-10 md:text-6xl md:leading-14 dark:text-gray-100">
          Goals
        </h1>
        <p className="text-lg leading-7 text-gray-500 dark:text-gray-400">
          Where I&apos;m heading, and how far I&apos;ve come.
        </p>
      </div>
      <div className="prose dark:prose-invert max-w-none pt-8 pb-8">
        <MDXLayoutRenderer code={goals.body.code} />
      </div>
    </div>
  )
}
