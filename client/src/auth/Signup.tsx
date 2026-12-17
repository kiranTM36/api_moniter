import Form, { type data } from './Form'

const Signup = () => {

  const handleSignUp = async( data : data) => {
    console.log("Signup Data",data);
  }
  return (
    <Form name='Sign Up' onEvent={handleSignUp} />
  )
}

export default Signup