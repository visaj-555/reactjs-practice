export const CustomButton = () => {
  
  const name = "Code Evolution"; 
  const handleClick = () => {
   console.log(`Hey ${name}, you clicked ${text}`)
  };


  // return <button onClick={handleClick}>Like</button>;
  // return <button onClick={ () => alert("THanks for Liking !! ")}>Like</button>;
    return <button onClick={handleClick}>{text}</button>;


};
