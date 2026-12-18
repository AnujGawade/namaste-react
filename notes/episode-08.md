# Class based Component's

### What is a JavaScript component?

- It's a normal JavaScript Function.

### What is a Class-based Component?

- It's a normal JavaScript Class.

## How to write a Class-based Component?

```javascript
class UserClass extends React.Component {
  render() {}
}
```

Here, this `extends React.Component` makes react know that it is a class based component.

`render()` will return a piece of JSX which will be displayed onto the UI.

`Class Based Component is a class which has a render() method that returns some pieces of JSX.`

## How to pass props in Class based Components

In Class based Component, we get the props inside the constructor and we definately have to use the super(props).

```javascript
constructor(props) {
    super(props)

    console.log(props)
}
```

**If we don't write super(props) then it gives us a error.**

## Reasoning

### 1. First, understand `extends React.Component`.

```javascript
class UserClass extends React.Component {}
```

This means UserClass inherits properties and methods from React.Component.

In JavaScript, whenever a class extends another class, it is called inheritance.
Here:

- UserClass is the child class.
- React.Component is the parent class.

### 2. Why do we need `super()`?

In JavaScript, when a child class has a constructor, it must call super() before accessing this.

```javascript
class UserClass extends React.Component {
  constructor(props) {
    console.log(this.props); // Error!
    super(props);
  }
}
```

```Output
Must call super constructor in derived class
before accessing 'this'
```

Why?

Because this is not initialized until the parent constructor has been called.

Calling:

```javascript
super(props);
```

does two things:

1. Calls the constructor of React.Component.
2. Initializes this so that your child class can access its inherited properties and methods

### 3. But why do we pass props to super()?

When React creates your component, it passes props to the constructor.

By writing:

```javascript
super(props);
```

you forward those props to the parent constructor `(React.Component)`.

`Once we have extracted the props in the contructor. Now the question is how to use them?`

React's component implementation uses these props to initialize this.props.

```javascript
<h2>{this.props.name}</h2>
```

As you know that we have use the `this` keyword inside our class. So that these props can be accessed anywhere inside my class.

## State Variable in Class Component

`Hooks` is a very new concept inside react earlier there used to be no hooks, no functional components. There was a old way to create a state.

- When we say we are loading a class-based component on our web page, that means we are creating a new instance of that class.
- Whenever we create an instance of this class, `constructor` is called and this is best place to recieve the props. And Best place to `create a state variable`.
- Earlier there were no hooks. There was a way to create state varibles. And that was using something known as `this.state`.

```javascript
this.state = {
  count: 0,
};
```

Now, When I want to add another state variable in the functional component, we something like:

```javascript
const [count] = useState(0);
const [count1] = useState(1);
```

But, in the class-based components we do something like:

```javascript
this.state = {
  count: 0,
  count1: 1,
};
```

As `this.state` is a big Object which will contain all the state variable.

### How to update these state variables.

```javascript
onClick={() => {
  this.setState({
  count: this.state.count + 1,
  });
}}
```

## How is the Class-based Component mounted on the Web Page

In our case, About page is the parent component.

- When we load this About component on the Web page.
- So, as you know javascript is synchronous single threaded so as it goes line by line it finds the `UserClass` component and it sees a class based component.
- This class based starts loading, and it goes to this component and it starts loading.
- Now a new instance of the class is created and what happens is when this class is called or maybe this class is instantiated, the constructor is called.
- First, the `constructor` is called and then the `render()`.

### Sometimes user's use `React.component` for class extends and some user's use `Component`.

```javascript
import React from "react";

class Home extends React.Component {}
```

```javascript
import { Component } from "react";

class Home extends Component {}
```

## LifeCycle of Class Based Component

As you can see in the About Page. It is a Parent component and UserClass is a child Component. The LifeCycle flow goes as

1. Parent Constructor
2. Parent Render
3. Child Constructor
4. Child Render

### Class based components also provides with `componentDidMount` method

When the component is loaded first of all the constructor is called then the render is called and once this constructor or class based component mounts on the DOM, then this `componentDidMount`.

The Mounting Cycle/LifeCycle goes as:-

1. Constructor
2. Render
3. componentDidMount

### Now What If I add the same `componentDidMount()` in the parent component.

The Mounting/LifeCycle goes as:-

1. Parent Constructor
2. Parent Render
3. Child Constructor
4. Child Render
5. Child componentDidMount()
6. Parent componentDidMount()

As you can see that the child is mounted before parent. Now why this happens?

`What is happening is that the Parent's constructor is called then the render will be called and when the component is rendering, so it will render whatever is in return and while rendering that it will see this children UserClass component. The Parent component has not yet finished mounting and it will go to the class based component and complete it's component lifecycle. And once the child's is mounted properly then Parent componentDidMount() is called.`

### Why did React provided us with `componentDidMount()`?

componentDidMount() is used to make api calls.

**Okay, But why inside componentDidMount()?**

If we have to make an API Call, first we will render the component, meaning the constructor will be called then the render() Will be called and then I will call the API in componentDidMount() and then I will fill the data of the API call in the component.

## Question

Suppose we have two child component in the parent component.

```javascript
import { Component } from "react";
import UserClass from "./UserClass";

class About extends Component {
  constructor(props) {
    super(props);

    console.log("Parent Constructor");
  }

  componentDidMount() {
    console.log("Parent Component did Mount");
  }

  render() {
    console.log("Parent Render");
    return (
      <div>
        <h1>About Class Component</h1>
        <UserClass name={"Anuj Gawade(class)"} />
        <UserClass name={"Diwakar Shukla(class)"} />
      </div>
    );
  }
}

export default About;
```

What will happen?

1. Parent Constructor
2. Parent Render
3. Anuj Child constructor
4. Anuj Child Render
5. Anuj Child componentDidMount()
6. Diwakar Child constructor
7. Diwakar Child Render
8. Diwakar Child componentDidMount()
9. Parent componentDidMount()

**But, this is wrong**. The Correct answer is:

1. Parent Constructor
2. Parent Render
3. Anuj Child constructor
4. Anuj Child Render
5. Diwakar Child constructor
6. Diwakar Child Render
7. Anuj Child componentDidMount()
8. Diwakar Child componentDidMount()
9. Parent componentDidMount()

**But why?**

Let's understand step by step:-

1. When the React compiles the `Parent Constructor` is executed.
2. Then the `render()` of Parent is executed.
3. Then it reads the return inside the render and it founds Two child components. Then it goes to the first child component and performs the React Lifecycle.
4. First Child's `Constructor` is called then the `render()` of the same component is called.
5. Now the Render phase is completed it batches the render phase, Instead of calling first child's `componentDidComponent()`.
6. Instead, it batches both child's render phases meaning it goes to the second child and completes it's render phase.
7. Once the Render phases of children are completed then the it performs the commit phase for both(first First's child then the second Child's), where it updates the DOM and calls componentDidMount().

**But the question why is it batching the render and commit phases of multiple children?**

- While loading/mounting a component, DOM Manipulation is most expensive task as it takes a lot of time. So react want to batch the render phase.

- In the render phase, react is dealing with Virtual DOM meaning performing the Reconciliation process, where it finds the differences between the new Virtual DOM and old Virtual DOM.

- Then what happens is when it tries to update the DOM it says that let me find out all the children's batch the render phase as it is very fast and as commit phase takes time.

- `In Short, When there are multiple children then it first performs render phase for all the children's and then move to the commit phase.`

```
The React LifeCycle has two phases for all three Mounting, Updating and Unmounting:-

1. Render Phase
   - Made Up of Two phases:
     - constructor
     - render
2. Commit Phase
   - Made Up of Two phases:
     - React Updates DOM
     - componentDidMount()

And this happens for every child, every parent and every component in React.
```

React also provides the `componentDidUnmount()`. `componentDidUnmount()` is called just before the component is unmouting.

`If you think that componentDidMount() === useEffect()`. Is it really? No
Never compare both of them.

### - If we don't add dependency array in useEffect(), What will happen?

--> The answer is that it will called on every render.

### - Now, things are different in class based components.

After first render `componentDidMount()` is called and after every subsequent render the it is **updated** not **mounted**.

### - If we don't add anything in dependency array [] in useEffect(), What will happen?

--> Then it is called called once on initial Render.

### - If we add a state variable in dependency array in useEffect(), What will happen?

--> Then whenever the value of the state variable changes then it is called.

**Now what if I want to do the same thing in Class-based component.**

In Class-based components, there is one method which is called after every render. `componentDidUpdate()`

Previously, what we used to do is

```javascript
componentDidUpdate(prevState, prevProps) {
  if(this.state.count !== prevState.count) {
    // code
  }
}
```

if two states:-

```javascript
componentDidUpdate(prevState, prevProps) {
  if(this.state.count !== prevState.count || this.state.count !== prevState.count ) {
    // code
  }
}
```

### Use Case of componentWillUnmount()

componentWillUnmount() is called when we are leaving/changing the page. When we are leaving the page we have lots of things that we need to clear.
