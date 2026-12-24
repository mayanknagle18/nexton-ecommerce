import React, { useState } from 'react';
import { Link } from 'react-router';
import eyeOpenIcon from "../../assets/images/icons/ne_eye_open.svg";
import eyeCloseIcon from "../../assets/images/icons/ne_eye_close.svg";

const Register = () => {
    const [showPasswordText, setShowPasswordText] = useState(false);
    const [showConfirmPasswordText, setShowConfirmPasswordText] = useState(false);
    const showPasswordFun = () => {
        setShowPasswordText(prev => !prev);
    };
    const showConfirmPasswordFun = () => {
        setShowConfirmPasswordText(prev => !prev);
    };
    return (
        <div className="ne_auth_sec">
            <div className="ne_container">
                <div className="ne_auth_wrap">
                    <h2>Register</h2>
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
                                <div className="ne_input_btn_wrap">
                                    <input type={showPasswordText ? "text" : "password"} name="" id="" className="ne_input"/>
                                    <button type="button" className={showPasswordText ? "ne_show_pass_btn ne_show_pass_close_btn" : "ne_show_pass_btn" } onClick={showPasswordFun}>
                                        <img src={eyeOpenIcon} className="ne_eye_open" alt="eye open icon"/>
                                        <img src={eyeCloseIcon} className="ne_eye_close" alt="eye close icon"/>
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div className="ne_label_input_main">
                            <div className="ne_label_input_wrap">
                                <label htmlFor="" className="ne_label">Confirm Password</label>
                                <div className="ne_input_btn_wrap">
                                    <input type={showConfirmPasswordText ? "text" : "password"} name="" id="" className="ne_input"/>
                                    <button type="button" className={showConfirmPasswordText ? "ne_show_pass_btn ne_show_pass_close_btn" : "ne_show_pass_btn" } onClick={showConfirmPasswordFun}>
                                        <img src={eyeOpenIcon} className="ne_eye_open" alt="eye open icon"/>
                                        <img src={eyeCloseIcon} className="ne_eye_close" alt="eye close icon"/>
                                    </button>
                                </div>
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
                            <h5>Already a member? <Link to="/login">Login</Link></h5>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default Register;