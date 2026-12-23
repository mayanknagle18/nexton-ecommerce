import React from 'react'
import { Link } from 'react-router';

const Login = () => {
  return (
    <div className="ne_auth_sec">
        <div className="ne_container">
            <div className="ne_auth_wrap">
                <h2>Login</h2>
                <form action="">
                    <div className="ne_label_input_main">
                        <div className="ne_label_input_wrap">
                            <label htmlFor="" className="ne_label">Email</label>
                            <input type="email" name="" id="" className="ne_input"/>
                        </div>
                    </div>
                    <div className="ne_label_input_main">
                        <div className="ne_label_input_wrap">
                            <label htmlFor="" className="ne_label">Password</label>
                            <input type="password" name="" id="" className="ne_input"/>
                        </div>
                    </div>
                    <div className="ne_auth_btn_wrap">
                        <button type="button" className="ne_button">Continue</button>
                    </div>
                    <div className="ne_auth_or_wrap">
                        <div className="au_auth_divider"></div>
                        <h6>OR</h6>
                        <div className="au_auth_divider"></div>
                    </div>
                    <div className="au_auth_new_user">
                        <h5>New user? <Link to="/register">Create an account</Link></h5>
                    </div>
                </form>
            </div>
        </div>
    </div>
  )
}

export default Login;