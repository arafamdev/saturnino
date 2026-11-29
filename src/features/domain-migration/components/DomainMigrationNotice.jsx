import { useId } from 'react'

import { Trans, useTranslation } from 'react-i18next'
import { Link } from 'react-router'

import { OFFICIAL_ORIGIN, isLegacyHostname } from '@/config/site'
import { cn } from '@/lib/utils'

const referenceClassName =
  'font-semibold underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-ring'
const stepKeys = ['export', 'open', 'restore', 'verify', 'install']

function DomainMigrationNotice({
  hostname = window.location.hostname,
  className,
}) {
  const { t } = useTranslation('common')
  const headingId = useId()
  if (!isLegacyHostname(hostname)) return null

  const values = {
    settings: t('app:navigation.settings'),
    data: t('app:dataManagement.title'),
    export: t('app:dataManagement.exportJson'),
    restore: t('app:dataManagement.import'),
    replace: t('app:dataManagement.confirmRestore'),
  }
  const components = {
    settings: <Link to="/app/settings" className={referenceClassName} />,
    label: <strong className="font-semibold text-foreground" />,
    official: (
      <a
        href={OFFICIAL_ORIGIN}
        target="_blank"
        rel="noreferrer"
        className={referenceClassName}
      />
    ),
    installation: (
      <Link to="/guide/installation" className={referenceClassName} />
    ),
  }

  return (
    <aside
      aria-labelledby={headingId}
      className={cn(
        'rounded-xl border bg-card p-4 text-sm leading-7 text-card-foreground sm:p-5',
        className,
      )}
    >
      <h2 id={headingId} className="font-semibold">
        {t('migration.title')}
      </h2>
      <p className="mt-1 text-muted-foreground">{t('migration.description')}</p>
      <details className="mt-2">
        <summary className="min-h-11 cursor-pointer rounded py-2 font-medium focus-visible:outline-2 focus-visible:outline-ring">
          {t('migration.summary')}
        </summary>
        <ol className="mt-2 list-decimal space-y-3 pl-6">
          {stepKeys.map((key) => (
            <li key={key} className="pl-1">
              <Trans
                ns="common"
                i18nKey={`migration.steps.${key}`}
                values={values}
                components={components}
              />
            </li>
          ))}
        </ol>
        <p className="mt-4 font-medium">{t('migration.keepOld')}</p>
        <Link
          to="/guide/backup#restore"
          className={cn(referenceClassName, 'mt-2 inline-block min-h-11 py-2')}
        >
          {t('migration.guide')}
        </Link>
      </details>
    </aside>
  )
}

export default DomainMigrationNotice
