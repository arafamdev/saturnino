import { act, render } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { afterEach, expect, it } from 'vitest'

import PublicMetadata from './PublicMetadata'

const canonical = document.createElement('link')
canonical.rel = 'canonical'
const openGraph = document.createElement('meta')
openGraph.setAttribute('property', 'og:url')
afterEach(() => {
  canonical.remove()
  openGraph.remove()
})

it('uses the official origin for public paths, excludes tracking/hash and resets when leaving public pages', async () => {
  document.head.append(canonical, openGraph)
  const router = createMemoryRouter(
    [
      { path: '/guide/:chapter?', element: <PublicMetadata /> },
      { path: '/app/projects/:id', element: <p>Private workspace</p> },
    ],
    { initialEntries: ['/guide/backup?source=old#restore'] },
  )
  render(<RouterProvider router={router} />)
  expect(canonical.href).toBe('https://saturnino.app/guide/backup')
  expect(openGraph.content).toBe(canonical.href)
  await act(() => router.navigate('/guide/installation'))
  expect(canonical.href).toBe('https://saturnino.app/guide/installation')
  await act(() => router.navigate('/app/projects/private-id'))
  expect(canonical.href).toBe('https://saturnino.app/')
  expect(openGraph.content).not.toContain('private-id')
})
