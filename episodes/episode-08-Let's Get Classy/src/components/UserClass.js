import React from "react";

class UserClass extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      count: 0,
    };

    console.log("Child Constructor");
  }

  componentDidMount() {
    console.log("Child Component did Mount");
  }

  render() {
    const { name } = this.props;
    const { count } = this.state;

    console.log("Child Render");
    return (
      <div className="user-card">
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
        <h2>{this.props.name}</h2>
        <h3>Location: Mumbai</h3>
        <h4>Contact: anujgawade1757@gmail.com</h4>
      </div>
    );
  }
}

export default UserClass;
