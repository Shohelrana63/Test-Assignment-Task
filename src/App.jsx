import AllPage from "./components/AllPage/AllPage";
import Button from "./components/Button/Button";
import CheckboxStack from "./components/Desktop/Desktop";
import Home from "./components/Home/Home";

function App() {
  return (
    <div className="main-container">
      <Button />
      <CheckboxStack />
      <Home />
      <AllPage />
    </div>
  );
}

export default App;
