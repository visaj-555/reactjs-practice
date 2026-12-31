import { useState } from "react";

export const Counter = () => {
  //   let count = 0;

  const [count, setCount] = useState(0);

  const handleClick = () => {
    // count = count + 1;
    setCount(count + 1);
    console.log(count);
  };

  return <button onClick={handleClick}> Count : {count} </button>;
};
