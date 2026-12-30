export const UserInfo = ({ name, age, city, email }) => {
  return (
    <div>
      <h3> {name} </h3>
      <h3> Age: {age} </h3>
      <h3> City : {city} </h3>
      <h3> Email : {email} </h3>
    </div>
  );
};
