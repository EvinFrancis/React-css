import React from 'react'
import bg  from '../assets/images/apple.jfif'

function About() {
  return (
    <div >
        <div style={{
            backgroundImage:`url(${bg})`,
            backgroundSize:'cover',
            height:'120vh',
            
            backgroundPosition:'center ',
            paddingTop:'100px',

        }} id='about'>

<h1>About</h1>
        </div>
      
    </div>
  )
}

export default About
