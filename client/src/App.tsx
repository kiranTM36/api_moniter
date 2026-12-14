import { BrowserRouter, Route, Routes } from "react-router-dom"
import Home from "./pages/Home"
import Dashboard from "./pages/Dashboard"
import Analyze from "./pages/Analyze"
import PageTransition from "./components/PageTransition"
import Form from "./auth/Form"

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />}>

          <Route index element={
            <PageTransition>
              <Dashboard />
            </PageTransition>
          } />

          <Route path="analyze" element={
            <PageTransition>
              <Analyze />
            </PageTransition>
          } />

        </Route>

        <Route path="/login" element={<Form />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App