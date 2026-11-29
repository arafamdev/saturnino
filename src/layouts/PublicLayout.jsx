import { Outlet } from 'react-router'

import DomainMigrationNotice from '@/features/domain-migration/components/DomainMigrationNotice'

import PublicMetadata from '@/components/shared/PublicMetadata'
import PublicFooter from '@/components/shared/PublicFooter'
import LandingHeader from '@/features/landing/components/LandingHeader'

import useScrollToLocation from '@/hooks/useScrollToLocation'

function PublicLayout() {
  useScrollToLocation()

  return (
    <div className="flex min-h-screen flex-col">
      <PublicMetadata />
      <LandingHeader />

      <main className="flex flex-1 flex-col">
        <DomainMigrationNotice className="mx-4 mt-4 sm:mx-6" />
        <Outlet />
      </main>

      <PublicFooter />
    </div>
  )
}

export default PublicLayout
