import React from "react";

class UserClass extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      count: 0,
      userInfo: {
        name: "Dummy",
        location: "Dummy",
        avatar_url: "Dummy",
      },
    };

    console.log("Child Constructor");
  }

  // async componentDidMount() {
  //   console.log("Child Component did Mount");

  //   const data = await fetch("https://api.github.com/users/AnujGawade");
  //   const json = await data.json();
  //   console.log(json);
  //   this.setState({
  //     userInfo: json,
  //   });
  // }

  componentDidMount() {
    this.setInterval(() => {
      console.log("Namaste React");
    }, 1000);

    console.log("Child Component did Mount");
  }

  componentWillUnmount() {
    clearInterval();
    console.log("Component Will Unmount");
  }

  render() {
    const { name, location, avatar_url } = this.state.userInfo;

    console.log("Child Render");
    return (
      <div className="user-card">
        <img src={avatar_url} />
        <h1>Count: {this.state.count}</h1>
        <button
          onClick={() => {
            this.setState({
              count: this.state.count + 1,
            });
          }}
        >
          Count Increase
        </button>
        <h2>{name}</h2>
        <h3>{location}</h3>
        <h4>Contact: anujgawade1757@gmail.com</h4>
      </div>
    );
  }
}

export default UserClass;
