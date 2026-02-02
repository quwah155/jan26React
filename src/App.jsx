// import React, { useState } from "react";

// export default function App() {
//   const [firstName, setfirstName] = useState("");
//   const [lastName, setlastName] = useState("");
//   const [email, setEmail] = useState("");
//   const [picture, setpicture] = useState("");
//   const [allUsers, setallUsers] = useState([]);
//   const [currentIndex, setcurrentIndex] = useState(null);

//   const submitUser = () => {
//     let user = {
//       firstName,
//       lastName,
//       email,
//       picture,
//     };

//     console.log(user);
//     setallUsers([...allUsers, user]);
//   };

//   const editUser = (index) => {
//      let user = {
//       firstName,
//       lastName,
//       email,
//       picture,
//     };
//     let newUsers = [...allUsers];
//     newUsers[currentIndex] = user;
//     setallUsers(newUsers);

//   }
//   return (
//     <>
//       <div>
//         <input
//           type="text"
//           placeholder="firstName"
//           onChange={(e) => setfirstName(e.target.value)}
//         />
//         <input
//           type="text"
//           placeholder="lastName"
//           onChange={(e) => setlastName(e.target.value)}
//         />
//         <input
//           type="email"
//           placeholder="email"
//           onChange={(e) => setEmail(e.target.value)}
//         />
//         <input
//           type="text"
//           placeholder="picture"
//           onChange={(e) => setpicture(e.target.value)}
//         />
//         <button onClick={submitUser}>Submit</button>
//       </div>

//       <div className="d-flex flex-wrap gap-2">
//         {allUsers.map((user, index) => (

//           <div className="card" style={{ width: "18rem" }} key={index}>
//             <img
//               src={user.picture}
//               className="card-img-top"
//               alt="..."
//             ></img>
//             <div className="card-body">
//               <h5 className="card-title">{user.firstName}</h5>
//               <h5 className="card-title">{user.lastName}</h5>
//               <p className="card-text">{user.email}</p>
//               <button
//                 className="btn btn-primary"
//                 data-bs-toggle="modal"
//                 data-bs-target="#exampleModal"
//                 onClick={() => setcurrentIndex(index)}
//               >
//                 Edit
//               </button>
//               <a href="#" className="btn btn-danger">
//                 delete
//               </a>
//             </div>
//           </div>
//         ))}
//       </div>

//       <div
//         className="modal fade"
//         id="exampleModal"
//         tabIndex="-1"
//         aria-labelledby="exampleModalLabel"
//         aria-hidden="true"
//       >
//         <div className="modal-dialog">
//           <div className="modal-content">
//             <div className="modal-header">
//               <h1 className="modal-title fs-5" id="exampleModalLabel">
//                 Modal title
//               </h1>
//               <button
//                 type="button"
//                 className="btn-close"
//                 data-bs-dismiss="modal"
//                 aria-label="Close"
//               ></button>
//             </div>
//             <div className="modal-body">
//               <input
//                 type="text"
//                 placeholder="firstName"
//                 onChange={(e) => setfirstName(e.target.value)}
//               />
//               <input
//                 type="text"
//                 placeholder="lastName"
//                 onChange={(e) => setlastName(e.target.value)}
//               />
//               <input
//                 type="email"
//                 placeholder="email"
//                 onChange={(e) => setEmail(e.target.value)}
//               />
//               <input
//                 type="text"
//                 placeholder="picture"
//                 onChange={(e) => setpicture(e.target.value)}
//               />
//             </div>
//             <div className="modal-footer">
//               <button
//                 type="button"
//                 className="btn btn-secondary"
//                 data-bs-dismiss="modal"
//               >
//                 Close
//               </button>
//               <button type="button" className="btn btn-primary" data-bs-dismiss="modal" onClick={editUser(currentIndex)}>
//                 Save
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }

// import Login from './components/Login'

// function App() {
//   return <Login />
// }

// const [name, setname] = useState('pampam')

// return (
//   <button  >{name}</button>
// )

// export default App

// import React from 'react'
// import Button from './components/Button'

// export default function App() {

//     const text ={
//         color: 'blue',
//         backgroundColor: 'yellow',
//         padding: '20px',
//     }
//   return (
//     <>
//     <div>
//         <h1 className='btn btn-danger'>

//             Hello World!
//         </h1>

//         <Button />
//         <Button />

//     </div>
//     </>
//   )
// }

// import React, { useState } from "react";
// import AddUser from "./components/AddUser";
// import DisplayUser from "./components/DisplayUser";

// const App = () => {
//   const [allUsers, setallUsers] = useState([]);

//   const deleteUser = (index) => {
//     console.log(index);
//     let newAllUsers = [...allUsers];
//     newAllUsers.splice(index, 1);

//     setallUsers(newAllUsers);
//   };
//   const submitUser = (userData) => {
//     // console.log(user);
//     // setallUsers(user)
//     setallUsers([...allUsers, userData]);
//     // let fruits = ["mango", 'apple', "orange"]
//     // let newFruits = [...fruits, 'cashew']
//   };
//   const editUser=(index, userData)=>{
//     let newAllUsers=[...allUsers];

//     console.log(index)
//     // console.log(user);

//     newAllUsers.splice(index, 1, userData)
//     setallUsers(newAllUsers)
//   }

//   return (
//     <div>
//       <AddUser allUsers={allUsers} submitUser={submitUser} />
//       <DisplayUser allUsers={allUsers} deleteUser={deleteUser} editUser={editUser}/>
//     </div>
//   );
// };

// export default App;

import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import About from "./pages/About";
import Navbar from "./components/Navbar";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import Profile from "./pages/Profile";

const App = () => {
  return (
    <>
      <Navbar />
      
      <Routes>
        <Route path="/about" element={<About />} />

        <Route path="/contact" element={<Contact />} />

        <Route path="/news" element={<Navigate to={"/about"}/>} />

        <Route path="/profile/:username" element={<Profile />} />




        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
};

export default App;
