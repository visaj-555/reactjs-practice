import "./App.css";
import Button from "./components/Button";
import { CandidateProfile } from "./components/CandiateProfile";
import { ContactForm } from "./components/ContactForm";
import { Hello } from "./components/Hello";
import { Product } from "./components/Products";
import { UserProfile } from "./components/UserProfile";
import Welcome from "./components/Welcome";
import { Greeting } from "./components/Greeting";
import { CardWrapper } from "./components/CardWrapper";
import { UserDetails } from "./components/UserDetails";

const App = () => {
  return (
    <div className="App">
      <h1> User Details : </h1>
      <UserDetails name = "BruceWayne" isOnline={false} />
      <UserDetails name = "Batman" isOnline={true} />
      <CardWrapper title="User Profile">
        <p> Bruce Wayne</p>
        <p> batman@gmail.com</p>
        <button> Edit Profile</button>
      </CardWrapper>
      <Greeting name="Visaj" message="Good morning" />
      <Greeting name="Sahil" message="Hey" />
      <Greeting name="Arya" />
      <Product
        title="Gaming laptop"
        price={1299.99}
        inStock={true}
        categories={["Electronics", "Mechanical", "Computer"]}
      />
      <Welcome name="Bruce" />
      <Welcome name="John" />
      <UserProfile />
      <ContactForm />
      <CandidateProfile />
      <Hello />
      <Button />
    </div>
  );
};

export default App;
