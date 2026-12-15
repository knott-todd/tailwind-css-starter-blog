import Link from '@/components/Link'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({ title: 'Work Portfolio' })

const tasks = [
  {
    title: 'Rebuilding a manufacturing quality-data pipeline',
    did: 'Rebuilt a quality-data pipeline that spans 4 Python microservices, using Celery task queues, gRPC APIs, and time-series data.',
    result: 'Spec checks run again on every battery cell at 3 factories.',
  },
  {
    title: 'Finding the bug behind falsely scrapped cells',
    did: 'Root-caused a production bug by analyzing test time-series data, then shipped the fix with pytest regression tests through code review.',
    result: 'Fixed the bug that had falsely scrapped about 4,500 battery cells.',
  },
  {
    title: 'Keeping quality data from being dropped',
    did: 'Deployed dedicated Celery workers to Kubernetes with Helm at 3 factories, and migrated service auth to OAuth 2.0 with token caching.',
    result: 'Out-of-memory crashes no longer drop quality data.',
  },
]

export default function WorkPortfolio() {
  return (
    <div className="divide-y divide-gray-200 dark:divide-gray-700">
      <div className="space-y-2 pt-6 pb-8 md:space-y-5">
        <h1 className="text-3xl leading-9 font-extrabold tracking-tight text-gray-900 sm:text-4xl sm:leading-10 md:text-6xl md:leading-14 dark:text-gray-100">
          Work Portfolio
        </h1>
        <p className="text-lg leading-7 text-gray-500 dark:text-gray-400">
          What I did on my co-op term, what came of it, and what I learned.
        </p>
      </div>

      <div className="space-y-10 pt-8 pb-8">
        <section>
          <h2 className="text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl dark:text-gray-100">
            Manufacturing Software Engineering Intern (Co-op)
          </h2>
          <p className="mt-1 text-gray-600 italic dark:text-gray-400">
            Tesla Inc., Battery Cell Manufacturing Software · Fremont, CA · Sep 2026 – Dec 2026
          </p>
          <p className="mt-4 text-gray-700 dark:text-gray-300">
            I worked on the software that checks battery cells against their specs as they are made.
            These are three of my tasks. My manager approved these details for posting; no internal
            data or code is shown.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">Tasks and results</h2>
          <ol className="mt-4 space-y-6">
            {tasks.map((t, i) => (
              <li key={t.title}>
                <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">
                  {i + 1}. {t.title}
                </h3>
                <p className="mt-1 text-gray-700 dark:text-gray-300">
                  <span className="font-semibold">What I did:</span> {t.did}
                </p>
                <p className="mt-1 text-gray-700 dark:text-gray-300">
                  <span className="font-semibold">Result:</span> {t.result}
                </p>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">
            <span className="font-semibold">Tools:</span> Python, Celery, gRPC, Kubernetes, Helm,
            pytest, OAuth 2.0, time-series data analysis
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">Reflection</h2>
          <p className="mt-4 text-gray-700 dark:text-gray-300">
            <span className="font-semibold">What I learned:</span> I’m still learning what ownership
            means, especially now that AI writes so much code. I knew from mechanical engineering
            that engineers are the ones answerable when a building, a bridge, or a rocket fails.
            This term showed me it’s the same in software. What separates a software engineer from a
            programmer is making the design and architecture decisions and staying in control of
            them, and agentic coding tools make that line sharper, not blurrier.
          </p>
          <p className="mt-4 text-gray-700 dark:text-gray-300">
            <span className="font-semibold">How this connects to my goals:</span> I’m also learning
            to manage projects: breaking work into components, working out what has to be done at
            each stage, then tackling it and delegating. My goal is to figure out the hard problems,
            then bring people along to solve them, starting with the climate group I started this
            fall. That takes exactly this skill, so the work has a shape other people can pick up.
            My progress on my co-op SMART goals is on my{' '}
            <Link
              href="/goals#smart-goals-for-my-co-op-term"
              className="text-primary-500 hover:text-primary-600 dark:hover:text-primary-400 font-medium"
            >
              Goals
            </Link>{' '}
            page.
          </p>
          <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">
            <span className="font-semibold">Lassonde competencies:</span> Professionalism (owning
            design decisions and their failures, not just writing code); Economics and Project
            Management (breaking work into stages and delegating it); Use of Engineering Tools
            (Celery, gRPC, Kubernetes, and test suites on a production system)
          </p>
        </section>

        <section>
          <p className="text-gray-700 dark:text-gray-300">
            Earlier roles, including HeftIQ, Dyer Solutions, and Juju Festival Tech, are on my{' '}
            <Link
              href="/career#experience"
              className="text-primary-500 hover:text-primary-600 dark:hover:text-primary-400 font-medium"
            >
              Career
            </Link>{' '}
            page.
          </p>
        </section>
      </div>
    </div>
  )
}
