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
