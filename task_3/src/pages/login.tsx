import users from '../user.json'
import './pages.css'
import { useNavigate } from "react-router-dom";


export default function Login() {

  const navigate = useNavigate();

  const handleLogin = (username:FormDataEntryValue | null, password:FormDataEntryValue | null) => {

    const Username = String(username).toLowerCase()
    const Username_ = String(username)
    const user = users.find((u) => u.username === Username && u.password === password)
    if (user) {
      sessionStorage.setItem("username", Username_)
      navigate("/home")
    } else {
      alert("Invalid Crediantials")
      window.location.reload()
    }

    console.log(typeof username,typeof password)
  }
  return (
    <div className="login-bg d-flex align-items-center justify-content-center">
      <div className='login-form d-flex flex-column align-items-center rounded-4 p-3'>
        <h1 className='mb-3 '>Login</h1>
        <form onSubmit={(e) => {
          e.preventDefault()

          const formData = new FormData(e.currentTarget)
          console.log(formData)
          handleLogin(
            formData.get("username"),
            formData.get("password")
          )
        }} className="p-2 d-flex flex-column">
          <div className='input-box py-2 px-3 rounded-5'>
            <input type="text" placeholder='Username' name='username' className='rounded-5 border-0 bg-transparent text-white' required />
            <i className='bx bxs-user'></i>
          </div>
          <div className='input-box py-2 px-3 rounded-5 mt-3'>
            <input type="password" placeholder='Password' name='password' className='rounded-5 border-0 bg-transparent text-white ' required />
            <i className='bx bxs-lock'></i>
          </div>
          <div className="d-flex justify-content-end text-secondary fw-medium pt-2">
            Forgot Password?
          </div>
          <button type='submit' className='border-0 rounded-5 p-1 mt-4'>Login</button>
        </form>
      </div>
    </div>
  )
}

