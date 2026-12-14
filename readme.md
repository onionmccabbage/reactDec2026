# ReactJS

#### Dec 8, 10, 14 2026

#### Toby Dussek - Framework Training

Thursday 9:00 start

* 9:30 start
* 11:00 coffee
* 12:30 to 1:30 lunch
* 3:00 tea
* 4:30 end

#### Repository
* https://github.com/onionmccabbage/reactDec2026

#### Tuesday
> Welcome back and technical check
  > React version 19.3, framework is vite, no ts
  > Dev Tools: using Visual Studio
  > module or commonjs
  > any preference for css: MUI
> NodeJS: a JavaScript engine underpinning everything we build
> npm Node Package Manager
  > now we also have pnpm, etc. which are faster
- React and ECMAScript Underlying Concepts
  - React functions become React elements (InitialCap)
  > the automated process of building the DOM 
  - How the browser uses our code
  > Immutable props and state (compare with immutable html and JS members: labels/memory)
  > state is the immutable data within a component
    > useState is a hook to change the state of a component
    > the original component is thrown away, replaced with a new instance of the component (with the new immutable state)
  > props are the (immutable) attributes of an html tag or of a React component instanced
> At least one implementation exercise
> End of day 'homework'
  > build another component for your app. include useState and props

#### Thursday
> oops: there is no JSON pipe in React!!!
> see the solution to accessing props in a page 
> nothing happens until an event occurs: user events or system events
> we may prevent the default behaviour of  <form> submit
> events, handlers and propagation/default
> one thread (to rule them all)
- Architecture, dev and prod
> Pure functions
> hooks and escape hatches
  - useEffect is for impure function (cannot predict the outcome)
  > such as get remote data (using fetch)
  - best to use a dependency array [nnnn, mmmm]
> Use React on non-react server-side (c#)
> IO-bound operations  ( these may slow operations somewhat )
> Promises and Observables
> Where state can live (local, parent, lifting state up...)
> implementing state, props, hooks, maybe reducers
> At least one implementation exercise
> End of day 'homework'....

#### Monday
> show the working russian data (problem of data being objects not array)
> can we make the russian data from an object to an array
> importance of index in repeated renders
> consider map, filter, push and reduce (all on arrays)
> Browser render cycle and 'time to first...'
> routing
> as much hands on as possible
> At least one implementation exercise
- fix the reduce example
> end of course feedback