import { createRouter } from '@tanstack/react-router'
import { pageIndex } from './pages'
import { routeTree } from './routeTree.gen'

export function getRouter() {
  return createRouter({
    routeTree,
    scrollRestoration: true,
    scrollRestorationBehavior: 'instant',
    // Turn the page forwards or backwards, following the magazine order (see styles.css)
    defaultViewTransition: {
      types: ({ fromLocation, toLocation, pathChanged }) =>
        fromLocation && pathChanged ? [pageIndex(toLocation.pathname) < pageIndex(fromLocation.pathname) ? 'page-back' : 'page-next'] : false,
    },
  })
}

declare module '@tanstack/react-router' {
  interface Register {
    router: ReturnType<typeof getRouter>
  }
}
