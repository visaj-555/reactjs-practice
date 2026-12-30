import "./App.css";
import Button from "./components/Button";
import { CandidateProfile } from "./components/CandiateProfile";
import { ContactForm } from "./components/ContactForm";
import { Hello } from "./components/Hello";
import { UserProfile } from "./components/UserProfile";
import Welcome from "./components/Welcome";

const App = () => {
  return (
    <div>
      <h1>App component</h1>
      <UserProfile />
      <ContactForm />
      <CandidateProfile />
      <Welcome />
      <Hello />
      <Button />
    </div>
  );
};

export default App;
