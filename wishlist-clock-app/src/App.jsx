import "./App.css";
import Clock from "./components/Clock";
import Wishlist from "./components/Wishlist"

function App() {
  return (
    <>
      <div className="app-content">
        <div className="title">
          <h1>Christmas Clock/Wishlist</h1>
        </div>

        <Wishlist />
        <Clock />
      </div>
    </>
  );
}

export default App;
