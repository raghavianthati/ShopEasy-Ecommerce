import Home from "./pages/Home";
import Cart from "./Cart";
import Orders from "./Orders";
import Navbar from "./components/Navbar";
import Admin from "./Admin";
import "./App.css";

function App() {
  return (
    <>
      <Navbar />
      <Home />
      <Cart />
      <Orders />
      <Admin />
    </>
  );
}

export default App;