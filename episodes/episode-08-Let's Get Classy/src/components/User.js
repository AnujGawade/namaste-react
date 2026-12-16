import { useState } from "react";

const User = ({ name }) => {
  const [count, setCount] = useState(0);
  return (
    <div className="user-card">
      <h1>Count: {count}</h1>
      <h2>{name}</h2>
      <h3>Location: Mumbai</h3>
      <h4>Contact: anujgawade1757@gmail.com</h4>
    </div>
  );
};

export default User;
