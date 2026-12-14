import React from "react";

class UserClass extends React.Component {
  constructor(props) {
    super(props);

    console.log(props);
  }

  render() {
    const { name } = this.props;
    return (
      <div className="user-card">
        <h2>{this.props.name}</h2>
        <h3>Location: Mumbai</h3>
        <h4>Contact: anujgawade1757@gmail.com</h4>
      </div>
    );
  }
}

export default UserClass;
