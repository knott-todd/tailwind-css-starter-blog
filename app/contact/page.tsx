import Link from '@/components/Link'
import SocialIcon from '@/components/social-icons'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({ title: 'Contact' })

const EMAIL = 'olusanya.nkt.todd@gmail.com'

const channels: {
  kind: 'mail' | 'linkedin' | 'github'
  label: string
  value: string
  href: string
}[] = [
  { kind: 'mail', label: 'Email', value: EMAIL, href: `mailto:${EMAIL}` },
  {
    kind: 'linkedin',
    label: 'LinkedIn',
    value: 'linkedin.com/in/olusanya-todd',
    href: 'https://www.linkedin.com/in/olusanya-todd',
  },
  {
    kind: 'github',
    label: 'GitHub',
    value: 'github.com/knott-todd',
    href: 'https://github.com/knott-todd',
  },
]

export default function Contact() {
  return (
    <div className="divide-y divide-gray-200 dark:divide-gray-700">
      <div className="space-y-2 pt-6 pb-8 md:space-y-5">
        <h1 className="text-3xl leading-9 font-extrabold tracking-tight text-gray-900 sm:text-4xl sm:leading-10 md:text-6xl md:leading-14 dark:text-gray-100">
          Contact
        </h1>
        <p className="text-lg leading-7 text-gray-500 dark:text-gray-400">
          Email is the fastest way to reach me.
        </p>
      </div>
      <ul className="space-y-6 pt-8 pb-8">
        {channels.map((c) => (
          <li key={c.label} className="flex items-center gap-4">
            <SocialIcon kind={c.kind} href={c.href} size={6} />
            <div>
              <p className="font-semibold text-gray-900 dark:text-gray-100">{c.label}</p>
              <Link
                href={c.href}
                className="text-primary-500 hover:text-primary-600 dark:hover:text-primary-400"
              >
                {c.value}
              </Link>
            </div>
          </li>
        ))}
        <li>
          <Link
            href="/static/Olusanya_Todd_Resume.pdf"
            className="text-primary-500 hover:text-primary-600 dark:hover:text-primary-400 font-semibold"
          >
            Download my resume (PDF)
          </Link>
        </li>
      </ul>
    </div>
  )
}
