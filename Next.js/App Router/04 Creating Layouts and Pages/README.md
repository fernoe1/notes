# Creating Layouts and Pages

You can create separate UI for each route using `layout.tsx` and `page.tsx`

To create a page:
- create a route segment using by creating a folder
- add a `page.tsx` inside of it

Colocation:
- folder is private unless theres `page.tsx`
- even if its public, Next.js only sends `page.tsx` and `layout.tsx`

Types of folders:
- `/dashboard` static route 
- `/dashbpard/[slug]` dynamic route
- `_components` private folder
- `(marketing)` route group

Partial rendering:
- if your layout has a page that is re-rendered, layout wont re-render