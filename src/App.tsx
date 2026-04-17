import "./App.css";
import Content from "./components/Content";
import Title from "./components/Title";

function App() {
  return (
    <div className="app">
      <Title text="Random Useless Facts" />
      <Content />
    </div>
  );
}

export default App;
