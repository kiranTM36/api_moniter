import { useDispatch } from 'react-redux';
import Form, { type data } from './Form'
import { type AppDispatch } from '../store/store';
import { signUp } from '../store/user';
import { useNavigate } from 'react-router-dom';

const Signup = () => {
  const dispatch = useDispatch<AppDispatch>()
  const navigate = useNavigate()
  const handleSignUp = async( data : data) => {
    const success = await dispatch(signUp(data))
    if(success){
      navigate('/login', { replace: true })
    }
  }
  return (
    <Form name='Sign Up' onEvent={handleSignUp} />
  )
}

export default Signup