import React, { useState } from 'react'
import {UserContext} from '../App.jsx'
import { useContext } from "react";

const Form = () => {
    const {setUser , user} = useContext(UserContext)
    const [ inputName , setInputName] = useState(user);
    
    function handleChange(event){
        setInputName(event.target.value)
    }

    function handleSubmit(event){
        event.preventDefault() 
        console.log(user)
        console.log(inputName)
        setUser(inputName);
        
    }

  return (
    <div>
        <form onSubmit={handleSubmit}>
            <label htmlFor="name"></label>
            <input type="text" id='name' name='name' onChange={handleChange} value={inputName}/>
            <button type='submit'>Change Name</button>
        </form>
    </div>
  )
}

export default Form