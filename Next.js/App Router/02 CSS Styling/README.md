# CSS Styling

`global.css`:
- can be used to apply global css style
- even if you use it in a child component, it will apply to all components

`layout.js`:
- outermost component in a route segment
- `root layout` is top-most layout in the root app directory, it is used to share html, body tags and common UIs
- layout must accept `children` props
- `promise` prop is optional if it requires data from dynamic route parameters

Tailwind:
- CSS framework that allows you to type utility classes for quick development
- in tailwind each class maps to one css attribute, so you don't have to worry about creating universal css styles for each component
- you are able to write CSS inside JSX/TSX

CSS Modules:
- locally scope CSS by using unique class names
- allows you to use same class in different components without worrying about collisions

`clsx` library:
- used to conditionally class components

Other styling options:
- Sass(css, scss)
- CSS-in-JS libraries