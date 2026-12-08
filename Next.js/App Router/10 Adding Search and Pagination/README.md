# Adding Search and Pagination

URL search params:
- bookmarkable and shareable URLs
- server-side rendering, URL parameters can be directly consumed on the server to render the initial state, making it easier to handle server rendering
- analytics and tracking, having search queries and filters directly in the URL makes it easier to track user behavior without requiring additional client-side logic

`next/navigation`:
- Next.js module all about navigation

`useSearchParams`:
- allows you to access the paramters of the current URL
- e.g. for `/dashboard/invoices?page=1&query=pending`, search params would be `{page: '1', query: 'pending'}`
- read more at [a](https://nextjs.org/docs/app/api-reference/functions/use-search-params) and [b](https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams)

`usePathname`:
- lets you read the current URL's pathname
- e.g. for `/dashboard/invoices/`, `usePathname` would return `'dashboard/invoices'`

`useRouter`:
- enables navigation between routes within client components programmatically compared to `<Link>`'s declarative navigation
- has [multiple methods](https://nextjs.org/docs/app/api-reference/functions/use-router#userouter) you can use

Client-Side Navigation:
- page transition happens using *JavaScript*, which is faster than default navigation done by the browser
- to verify it, change css property of the page, and check if that changed property persists
- does not hit the server for RSC payload during each navigation

`defaultValue` vs `value`:
- uncontrolled vs controlled
- React manages `value` with a state, while `defaultValue` native input will manage its own state

`page.tsx`:
- has props that contains params and searchParams

Debouncing:
- programming practice that limits the rate at which a function can fire
- when an event that should be debounced(e.g. click/keystroke) occurs, a timer starts
- if a new event occurs before the timer expires, the timer is reset
- if the timer reaches the end of its countdown, the debounced function is executed

Server Components:
- can only be rerendered if the URL changes or the page gets refreshed
- so the only way for you to rerender server components through client components is to change the URL or refresh
- only the changed server components get rerendered