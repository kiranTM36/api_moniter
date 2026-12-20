import { BrowserRouter, Route, Routes } from "react-router-dom"
import Home from "./pages/Home"
import Dashboard from "./pages/Dashboard"
import Analyze from "./pages/Analyze"
import PageTransition from "./components/PageTransition"
import Login from "./auth/Login"
import Signup from "./auth/Signup"
import Moniter from "./pages/Moniter"
import Error from "./pages/Error"
import History from './pages/History'
import Landing from "./pages/Landing"
import Collection from "./pages/Collection"
import SIngleCollection from "./pages/SIngleCollection"

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PageTransition><Landing></Landing></PageTransition>} />

        <Route path="/api-moniter" element={<PageTransition><Home /></PageTransition>}>

          <Route path="dashboard" element={<PageTransition> <Dashboard /> </PageTransition> } />
          <Route path="analyze" element={<PageTransition> <Analyze /> </PageTransition> } />
          <Route path="moniter" element={<PageTransition> <Moniter /> </PageTransition>} />
          <Route path="collection" element={<PageTransition> <Collection /> </PageTransition>} />
          <Route path="error" element={<PageTransition> <Error /> </PageTransition>} />
          <Route path="collection/:name" element={<PageTransition><SIngleCollection /></PageTransition>} />
          <Route path="history" element={<PageTransition> <History /> </PageTransition>} />

        </Route>

        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App