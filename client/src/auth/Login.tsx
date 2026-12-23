import { useDispatch } from "react-redux";
import Form, { type data } from "./Form"
import { type AppDispatch } from "../store/store";
import { login } from "../store/user";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const dispatch = useDispatch<AppDispatch>()
  const navigate = useNavigate()
  const handleLogin = async(data : data) => {
    const sucess = await dispatch(login(data))

    if(sucess){
      navigate('/api-moniter/dashboard', { replace: true })
    }
  }
  return (
    <Form name="Login" onEvent={handleLogin} />
  )
}

export default Login