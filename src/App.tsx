import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import MyCard from "./myComponents/MyCard";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <MyCard />
    </>
  );
}

export default App;
