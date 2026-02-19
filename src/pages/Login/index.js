import {useState} from 'react'
import Cookies from 'js-cookie'

const Login = props => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const onSubmit = async e => {
    e.preventDefault()

    const url = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify({username, password}),
    }

    const response = await fetch(url, options)
    const data = await response.json()

    if (response.ok) {
      Cookies.set('jwt_token', data.jwt_token, {expires: 30})
      props.history.replace('/')
    } else {
      setError(data.error_msg)
    }
  }

  return (
    <form onSubmit={onSubmit}>
      <img
        src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
        alt="website logo"
      />

      <label htmlFor="username">USERNAME</label>
      <input
        id="username"
        value={username}
        onChange={e => setUsername(e.target.value)}
      />

      <label htmlFor="password">PASSWORD</label>
      <input
        id="password"
        type="password"
        value={password}
        onChange={e => setPassword(e.target.value)}
      />

      <button type="submit">Login</button>

      {error && <p>{error}</p>}
    </form>
  )
}

export default Login
