import React from "react";
import { useState, useEffect } from "react";
import axios from "axios";

const Rest = () => {
  const [users, setUsers] = useState([]); 
  const [form, setForm] = useState({ name: "", password: "", id: "" });

  useEffect(() => {
    axios
      .get("http://localhost:3000/")
      .then((res) => {
        setUsers(res.data);
      })
      .catch((err) => {
        console.log("error", err);
      });
  }, []); // <- run 1 bar hoga

  function handleSubmition(){ //add user
    axios.post('http://localhost:3000/' , form)
    .then((res)=>{
        setUsers(res.data)
    })
    .catch((err)=>{
        console.log("Error",err)
    })
  }

  function deleteUser(id) {
    axios
      .delete(`http://localhost:3000/${id}`)
      .then((res) => {
        console.log("Deleted:", res.data);

        setUsers(res.data.users);
      })
      .catch((err) => {
        console.log(err);
      });
  }

  function changeHandle(event){
    setForm({ ...form , 
        [event.target.name]: event.target.value
    })
  }

  return (
    <div>
      {/* All Users */}
      <h1>All users</h1>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            ID: {user.id} Name: {user.name}{" "}
            <button
              onClick={() => {
                deleteUser(user.id);
              }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>

      {/* for add user send post request */}
      <h3>Add new User form</h3>
      <form onSubmit={handleSubmition}>
        <label htmlFor="name">Name</label>;
        <input type="text" placeholder="Enter Name" id="name" name="name" onChange={changeHandle}/>
        <br />

        <label htmlFor="id">ID</label>;
        <input type="text" placeholder="Enter id" id="id" name="id" onChange={changeHandle}/>
        <br />

        <label htmlFor="password">password</label>;
        <input
          type="text"
          placeholder="Enter password"
          id="password"
          name="password"
          onChange={changeHandle}
        />
        <br />

        <button type="submit">Add user</button>
      </form>

    </div>
  );
};

export default Rest;
