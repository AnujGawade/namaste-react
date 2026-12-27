// import User from "./User";
// import UserClass from "./UserClass";

// const About = () => {
//   return (
//     <div>
//       <h1>About</h1>
//       {/* <User name={"Anuj Gawade(Functional)"} /> */}
//       <UserClass name={"Anuj Gawade(class)"} />
//     </div>
//   );
// };

// export default About;

import { Component } from 'react';
import UserClass from './UserClass';
import UserContext from '../utils/UserContext';

class About extends Component {
  constructor(props) {
    super(props);

    console.log('Parent Constructor');
  }

  componentDidMount() {
    console.log('Parent Component did Mount');
  }

  render() {
    console.log('Parent Render');
    return (
      <div>
        <h1>About Class Component</h1>
        <div>
          LoggedIn User
          <UserContext.Consumer>
            {({ loggedInUser }) => (
              <h1 className="text-xl font-bold">{loggedInUser}</h1>
            )}
          </UserContext.Consumer>
        </div>
        <UserClass name={'Anuj Gawade(class)'} />
      </div>
    );
  }
}

export default About;
