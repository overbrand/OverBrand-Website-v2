import { createClient } from '@/lib/supabase/server'
import { requireAdmin } from '@/lib/supabase/admin'
import Link from 'next/link'
import { getTranslations } from 'next-intl/server'

const STATUS_COLORS: Record<string, { color: string }> = {
  not_started: { color: '#6b7280' },
  in_progress: { color: '#3a6fd8' },
  review:      { color: '#f59e0b' },
  completed:   { color: '#22c55e' },
}

export default async function AdminProjetsPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  await requireAdmin()
  const supabase = await createClient()
  const t = await getTranslations({ locale, namespace: 'admin' })

  const { data: projects } = await supabase
    .from('projects')
    .select('*')
    .order('created_at', { ascending: false })

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '3rem', color: 'var(--text)', lineHeight: 1 }}>
          {t('projects.title')}
        </h1>
        <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>
          {t('projects.count', { count: projects?.length ?? 0 })}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {projects?.map((p) => {
          const s = STATUS_COLORS[p.status]
          return (
            <Link key={p.id} href={`/${locale}/admin/projects/${p.id}`}>
              <div className="card p-5 group cursor-pointer">
                <div className="flex items-start justify-between gap-2 mb-3">
                  <h3 className="font-bold text-sm" style={{ color: 'var(--text)' }}>{p.title}</h3>
                  <span className="text-xs font-bold px-2 py-0.5 flex-shrink-0" style={{ color: s?.color, background: `${s?.color}18`, clipPath: 'polygon(4px 0%,100% 0%,calc(100% - 4px) 100%,0% 100%)' }}>
                    {s && t(`projectStatus.${p.status}`)}
                  </span>
                </div>

                {p.description && (
                  <p className="text-xs mb-3 line-clamp-2" style={{ color: 'var(--text-muted)' }}>{p.description}</p>
                )}

                {/* Progress */}
                <div className="mb-1">
                  <div className="flex justify-between text-xs mb-1" style={{ color: 'var(--text-subtle)' }}>
                    <span>{t('projects.progress')}</span>
                    <span className="font-bold" style={{ color: 'var(--primary)' }}>{p.progress}%</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full" style={{ background: 'var(--border)' }}>
                    <div className="h-1.5 rounded-full transition-all" style={{ width: `${p.progress}%`, background: 'var(--primary)' }} />
                  </div>
                </div>

                {p.deadline && (
                  <div className="text-xs mt-3" style={{ color: 'var(--text-subtle)' }}>
                    {t('projects.deadline', { date: new Date(p.deadline).toLocaleDateString(locale) })}
                  </div>
                )}
              </div>
            </Link>
          )
        })}

        {!projects?.length && (
          <div className="col-span-3 text-center py-16" style={{ color: 'var(--text-subtle)' }}>
            {t('projects.empty')}
          </div>
        )}
      </div>
    </div>
  )
}
