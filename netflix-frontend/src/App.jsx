import {Routes, Route} from "react-router"
import { Home } from "./pages/home/Home"
import { Login } from "./pages/login/Login"
import { Player } from "./pages/player/Player";

function App() {

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/player/:id" element={<Player />} />
    </Routes>
  );
}

export default App
