import React from 'react'
import Input from './Input'
import Button from './Button'

function Login() {
  return (
    <div className="page">
      <div className="login-box">

        <h1>Sign in to Zendesk</h1>

        <p className="subdomain-text">yoursubdomain.zendesk.com</p>

        <Input />

        <a href="#" className="forgot">
          Forgot your subdomain?
        </a>

        <Button text="Sign in" type="primary" />
        <Button text="New here? Start free trial" type="secondary" />

      </div>
    </div>
  )
}

export default Login

