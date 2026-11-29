import FunctionComponent from "./components/FunctionComponent";
import ClassComponent from "./components/ClassComponent";
import Props from "./components/Props";
import DestructuringProps from "./components/DestructuringProps";

function App() {
  return (
    <div>
      <FunctionComponent />
      <ClassComponent />
      <Props message="I want a laborgenie hurancan" />
      <DestructuringProps
        message="I want a laborgenie hurancan"
        author="Your Name"
      />
    </div>
  );
}

export default App;