# Installing Next.js

Next.js:
- uses file based routing system
- can use folders and files to define routes

Pages:
- UI rendered on a specific route

Layouts:
- UI shared between multiple pages
- on navigation, they preserve state, remain interactive, and do not re-render
- root layout is defined in the root of app folder, it is required and must contain html and body tags
- wraps each other hierarchically
- nested layouts within dynamic segments can also access `params` prop

Nested route:
- composed of multiple url segments(`/blog/[slug]`)
- `/` root segment, `blog` segment, `[slug]` leaf segment
- folders are used to create url segments
- `page` and `layout` files are used to define UI for a segment
- folder wrapped in `[]` is a dynamic segment, which is used to create pages based on different data
- dynamic segments use `params` prop, while static routes resolve `params` to `{}`

`<Link></Link>`:
- primary way to navigate in Next.js
- you can stull use useRouter hook for more advanced navigation

