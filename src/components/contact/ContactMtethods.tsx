
import { ArrowUpRight, Mail, MessageCircle } from 'lucide-react'
import { useTranslation } from 'react-i18next'

export default function ContactMethods() {
  const { t } = useTranslation()

  const methods = [
    {
      key: 'email',
      label: t('contactPage.email'),
      description: t('contactPage.emailDescription'),
      value: 'bl4tboy@gmail.com',
      href: 'mailto:bl4tboy@gmail.com',
      icon: Mail,
      action: t('contactPage.contact'),
    },
    {
      key: 'whatsapp',
      label: t('contactPage.whatsapp'),
      description: t('contactPage.whatsappDescription'),
      value: '+55 81 98618-9572',
      href: 'https://wa.me/5581986189572',
      icon: MessageCircle,
      action: t('contactPage.contact'),
    },
    {
      key: 'instagram',
      label: t('contactPage.instagram'),
      description: t('contactPage.instagramDescription'),
      value: '@fa.bl4tboy',
      href: t('highlightsPage.social.instagram'),
      icon: ArrowUpRight,
      action: t('contactPage.visit'),
    },
    {
      key: 'tiktok',
      label: t('contactPage.tiktok'),
      description: t('contactPage.tiktokDescription'),
      value: '@bl4tboymid',
      href: t('highlightsPage.social.tiktok'),
      icon: ArrowUpRight,
      action: t('contactPage.visit'),
    },
  ]

  return (
    <section className="relative px-6 py-24 md:px-12 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12">
          <span className="text-xs font-bold tracking-[0.35em] text-red-500">
            {t('contactPage.methodsEyebrow')}
          </span>

          <h2 className="mt-4 text-4xl font-black tracking-tight text-white md:text-6xl">
            {t('contactPage.methodsTitle')}
          </h2>

          <p className="mt-4 max-w-xl text-sm leading-7 text-zinc-500">
            {t('contactPage.methodsDescription')}
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {methods.map((method, index) => {
            const Icon = method.icon

            return (
              <a
                key={method.key}
                href={method.href}
                target={method.key === 'email' ? undefined : '_blank'}
                rel="noreferrer"
                className="group relative flex min-h-56 flex-col justify-between overflow-hidden border border-white/10 bg-white/[0.02] p-7 transition-all duration-500 hover:border-red-500/50 hover:bg-white/[0.04] md:p-9"
              >
                <span className="absolute right-7 top-6 text-xs font-bold text-zinc-700">
                  0{index + 1}
                </span>

                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center border border-white/10 text-red-500 transition-colors group-hover:border-red-500/40 group-hover:bg-red-500/10">
                    <Icon size={21} />
                  </div>

                  <ArrowUpRight
                    size={20}
                    className="text-zinc-600 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-red-500"
                  />
                </div>

                <div className="mt-12">
                  <h3 className="text-xl font-black tracking-wide text-white">
                    {method.label}
                  </h3>

                  <p className="mt-2 text-sm text-zinc-500">
                    {method.description}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                    <span className="text-sm font-semibold text-zinc-300">
                      {method.value}
                    </span>

                    <span className="text-[10px] font-bold tracking-[0.2em] text-red-500">
                      {method.action}
                    </span>
                  </div>
                </div>
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
