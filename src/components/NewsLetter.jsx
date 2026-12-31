import { ActionButton } from "./ActionButton";

export const Newsletter = () => {
  const handleClick = () => {
    alert("Successfully subscribed!");
  };

  return (
    <div>
      <h2>Subscribe to Newsletter</h2>
      <ActionButton
        text="Subscribe"
        onClick={handleClick}
      />
    </div>
  );
};