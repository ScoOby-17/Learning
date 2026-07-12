import React from 'react'
import { useNavigate } from 'react-router-dom'

const Contact = () => {
  const navigate = useNavigate()
  return (
    <div>
        <h1>Contact Page</h1>
        <button className='contact-button' onClick={()=>{navigate('info')}}>Contact info</button>
        <button className='contact-button' onClick={()=>{navigate('form')}}>Contact form</button>
    </div>
  )
}

export default Contact