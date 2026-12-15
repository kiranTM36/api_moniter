import { BrowserRouter, Route, Routes } from "react-router-dom"
import Home from "./pages/Home"
import Dashboard from "./pages/Dashboard"
import Analyze from "./pages/Analyze"
import PageTransition from "./components/PageTransition"
import Login from "./auth/Login"
import Signup from "./auth/Signup"
import Moniter from "./pages/Moniter"

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />}>

          <Route index element={<PageTransition> <Dashboard /> </PageTransition> } />
          <Route path="analyze" element={<PageTransition> <Analyze /> </PageTransition> } />
          <Route path="moniter" element={<PageTransition> <Moniter /> </PageTransition>} />

        </Route>

        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App