import { UserInfo } from "./UserInfo";

export const UserCard = (props) => {
  return (
    <div>
      <h2> User Details </h2>
      <UserInfo {...props} />
    </div>
  );
};


// Using rest destructuring 

// export const UserCard = ({ title, ...userProps }) => {
//   return (
//     <div>
//       <h2>{title || "User Details"}</h2>
//       <UserInfo {...userProps} />
//     </div>
//   );
// };