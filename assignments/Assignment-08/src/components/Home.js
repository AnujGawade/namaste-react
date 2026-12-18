import { Component } from "react";
import UserData from "./UserData";

class Home extends Component {
  constructor() {
    console.log("Parent Constructor");
    super();

    this.state = {
      userInfo: {
        name: "",
        email: "",
        location: "",
        companyName: "",
        bio: "",
        avatar_url: "",
      },
    };
  }

  async componentDidMount() {
    console.log("Parent Component Did Mount");
    const response = await fetch(`https://api.github.com/users/AnujGawade`);
    const data = await response.json();
    this.setState({
      userInfo: data,
    });
  }

  render() {
    console.log("Parent render");
    const { name, email, location, companyName, bio, avatar_url } =
      this.state.userInfo;
    return (
      <div className="">
        <h1>User Information</h1>
        <UserData
          name={name}
          email={email}
          location={location}
          companyName={companyName}
          bio={bio}
          avatar={avatar_url}
        />
      </div>
    );
  }
}

export default Home;
