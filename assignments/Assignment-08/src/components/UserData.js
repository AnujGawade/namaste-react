import { Component } from "react";

class UserData extends Component {
  constructor(props) {
    super(props);
    console.log("Child Constructor");
  }

  componentDidMount() {
    setInterval(() => {
      console.log("Anuj");
    }, 1000000);
  }

  componentWillUnmount() {
    clearInterval();
  }

  render() {
    console.log("Child render");
    const { name, avatar, bio, location, email } = this.props;
    return (
      <div>
        <h1>UserData</h1>
        <img src={avatar} />
        <p>{name}</p>
        <p>{bio}</p>
        <p>{location}</p>
        <p>{email}</p>
      </div>
    );
  }
}

export default UserData;
