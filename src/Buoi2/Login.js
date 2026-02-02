import "./Login.css"
function Login() {
    return(
        <div className="nen">
            <div className="khung-login">
                <h2>LOGIN</h2>

                <div className="onhap">
                    <label>Username</label>  <br/>
                    <input type="text" placeholder="Type your username"/>
                    <div className="onhap2">
                        <label>Password</label> <br/>
                        <input type="password" placeholder="Type your password"></input>
                    </div>
                
                </div>
            </div>
        </div>
    )
}

export default Login;