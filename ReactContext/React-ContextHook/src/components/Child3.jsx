import React, { useContext } from 'react'
import {UserContext} from '../App.jsx'



const Child3 = () => {
    const {user} = useContext(UserContext)
    return (
      <div>Child3
          <h4>{user}</h4>
      </div>
  )
}

export default Child3