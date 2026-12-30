// With jsx :

import React from 'react'

// function Hello() {
//   return (
//     <div>Hello</div>
//   )
// }

// export default Hello

// Without jsx :
export const Hello = () => {
  return React.createElement(
    "div",
    { id: "container" },
    React.createElement("h1", null, "Hello World")
  );
};
