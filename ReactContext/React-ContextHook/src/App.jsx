import React, { createContext, useState } from 'react'
import Child1 from './components/Child1';
import Form from './components/Form';


export const UserContext = createContext();

const App = () => {

  const [user , setUser] = useState("Suhaib")
  return (
    <UserContext.Provider value={{user , setUser}}>
      <div>
        <Form/>
        <Child1/>
      </div>
    </UserContext.Provider>
  )
}

export default App
