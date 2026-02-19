function Signin() {
  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-4 text-center">

          <h1 className="mb-3">LOGO</h1>
          <h5 className="mb-4">Please sign in</h5>

          <div className="form-floating mb-2">
            <input
              type="email"
              className="form-control"
              placeholder="Email address"
            />
            <label>Email address</label>
          </div>

          <div className="form-floating mb-3">
            <input
              type="password"
              className="form-control"
              placeholder="Password"
            />
            <label>Password</label>
          </div>

          <div className="form-check text-start mb-3">
            <input className="form-check-input" type="checkbox" />
            <label className="form-check-label">
              Remember me
            </label>
          </div>

          <button className="btn btn-primary w-100 mb-3">
            Sign in
          </button>

          <p className="text-muted">© 2017–2020</p>

        </div>
      </div>
    </div>
  );
}

export default Signin;



