import React from 'react'

function Button({ text, type }) {
  return (
    <button className={`btn ${type}`}>
      {text}
    </button>
  )
}

export default Button


// import React from 'react'

// function Button() {

// const shout=(s)=>{

//     alert(`hello ${s}`)
// }



//   return (
//     <div>
//     <button className='btn btn-success text-primary' onClick={()=>{shout('boss')}}> hello mate</button>

//     </div>
//   )
// }

// export default Button