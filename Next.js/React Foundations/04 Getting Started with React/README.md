# Getting Started with React

To use React you need two packages:
- react is core React library
- react-dom provides DOM-specific methods so you are able to use React with DOM

esm.sh:
- a CDN that servers JavaScript packages as ESM directly over HTTPS

?def:
- ?dev suffix of esm.sh React loads development build of react

createRoot(domNode, options?):
- lets you create a root to display React components inside a browser DOM node

root.render():
- call it to update a React component inside a hydrated React root

JSX:
- syntax extension for JavaScript that allows you to describe your UI in a HTML-like syntax
- browsers don't understand JSX out of the box, so you'll need JavaScript compiler like Babel

rules of JSX:
- return a single root element(<>)
- close all the tags(`<img />`, `<li></li>`)
- camelCase most of the things(class->className)

React:
- uses your components UI as a tree, then uses it to render DOM
- render tree is a UI tree composed of the rendered components
- react app can also be modeled as module dependency tree, with each module importing different modules
