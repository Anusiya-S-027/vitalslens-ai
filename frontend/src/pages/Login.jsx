function Login() {

  return (
    <div style={{
      display:"flex",
      flexDirection:"column",
      width:"300px",
      margin:"100px auto"
    }}>

      <h2>Login</h2>

      <input
        type="email"
        placeholder="Email"
      />

      <input
        type="password"
        placeholder="Password"
        style={{marginTop:"10px"}}
      />

      <button style={{
        marginTop:"10px"
      }}>
        Login
      </button>

    </div>
  )
}

export default Login