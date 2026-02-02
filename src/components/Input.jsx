import React from 'react'

function Input() {
  return (
    <div className="input-wrapper">
      <input
        type="text"
        placeholder=""
        className="input"
      />
      <span className="suffix">.zendesk.com</span>
    </div>
  )
}

export default Input
