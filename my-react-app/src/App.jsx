import UseStateDemo from "./components/UseStateDemo";
import UseEffectDemo from "./components/UseEffectDemo";
import UseContextDemo from "./components/UseContextDemo";
import UseRefDemo from "./components/UseRefDemo";
import UseReducerDemo from "./components/UseReducerDemo";
import UseCallbackDemo from "./components/UseCallbackDemo";
import UseMemoDemo from "./components/UseMemoDemo";

export default function App() {
  return (
    <div>
      <h1>React Hooks</h1>
      <UseStateDemo />
      <UseEffectDemo />
      <UseContextDemo />
      <UseRefDemo />
      <UseReducerDemo />
      <UseCallbackDemo />
      <UseMemoDemo />
    </div>
  );
}
