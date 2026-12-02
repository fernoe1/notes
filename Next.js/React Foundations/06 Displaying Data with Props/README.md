# Displaying Data with Props

Props:
- react components use props to communicate with each other
- information passed around(title)
- just like the normal tags(height, width, src, className)
- data flows down the component tree
- only argument for component
- can have default value if its not used or `undefined`, default value will not be used for `null` or `0`
- use spread syntax if your component requires every prop of parent
- child components will be saved in **children** prop, think of it as a hole that can be filled in by parent
- not always static(component may receive different ones)
- immutable, mutable only through parent

Using variables in JSX:
- to use variables in JSX, use `{ title }`
- think of `{}` as entering JS land

`arr.map( ( a ) => <tag key={ id } >{ a }</tag> )` mapping syntax

`<Fragment key="" >` fragment is used when a map returns multiple elements

Components don't get key implicitly from props

Conditional rendering:
- return null if you don't want anything to show
- `if`, `?`, `&&`
