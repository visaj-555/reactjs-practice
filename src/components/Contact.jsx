import { ActionButton } from "./ActionButton";

export const Contact = () => {
  const handleClick = () => {
    alert("Message button clicked!");
  };

  return (
    <div>
      <h2>Contact us</h2>
      <ActionButton
        text="Send Message"
        onClick={handleClick}
      />
    </div>
  );
};