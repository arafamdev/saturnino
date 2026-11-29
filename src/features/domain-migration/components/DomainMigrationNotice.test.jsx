import { act, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { expect, it } from 'vitest'

import { LEGACY_ORIGIN, OFFICIAL_ORIGIN } from '@/config/site'
import i18n from '@/i18n'

import DomainMigrationNotice from './DomainMigrationNotice'

function mount(hostname) {
  return render(
    <MemoryRouter>
      <DomainMigrationNotice hostname={hostname} />
    </MemoryRouter>,
  )
}

it.each([
  'saturnino.app',
  'www.saturnino.app',
  'localhost',
  '127.0.0.1',
  'saturnino-preview.vercel.app',
  'saturnino-app.vercel.app.example.com',
  'other-saturnino-app.vercel.app',
])('does not show migration instructions on %s', (hostname) => {
  const { container } = mount(hostname)
  expect(container).toBeEmptyDOMElement()
})

it.each(['en', 'pt-PT'])(
  'provides a nonblocking migration procedure in %s',
  async (language) => {
    await act(() => i18n.changeLanguage(language))
    localStorage.setItem('migration-test-sentinel', 'preserved')
    const storedBefore = JSON.stringify(localStorage)
    const user = userEvent.setup()
    const { container } = mount(new URL(LEGACY_ORIGIN).hostname)
    const notice = screen.getByRole('complementary', {
      name: i18n.t('common:migration.title'),
    })
    expect(notice).toBeVisible()
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    const details = container.querySelector('details')
    expect(details).not.toHaveAttribute('open')
    const summary = within(notice).getByText(i18n.t('common:migration.summary'))
    // Native summary keyboard activation is verified in Chrome; jsdom models clicks.
    await user.click(summary)
    expect(details).toHaveAttribute('open')
    expect(within(notice).getAllByRole('listitem')).toHaveLength(5)
    const links = within(notice).getAllByRole('link')
    expect(links.map((link) => link.getAttribute('href'))).toEqual([
      '/app/settings',
      OFFICIAL_ORIGIN,
      '/guide/installation',
      '/guide/backup#restore',
    ])
    expect(links[1]).toHaveAttribute('target', '_blank')
    expect(links[1]).toHaveAttribute('rel', 'noreferrer')
    for (const key of [
      'navigation.settings',
      'dataManagement.title',
      'dataManagement.exportJson',
      'dataManagement.import',
      'dataManagement.confirmRestore',
    ]) {
      expect(notice.textContent).toContain(i18n.t(`app:${key}`))
    }
    expect(notice).toHaveTextContent(i18n.t('common:migration.keepOld'))
    expect(notice.textContent).not.toMatch(
      /<\/?(?:label|settings|official|installation)>|\{\{/,
    )
    expect(JSON.stringify(localStorage)).toBe(storedBefore)
    localStorage.removeItem('migration-test-sentinel')
  },
)
