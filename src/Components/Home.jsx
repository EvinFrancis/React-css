import React from 'react'
import bg  from '../assets/images/Beverages.webp'

function Home() {
  return (
    <div id='home'>
        <div style={{
            backgroundImage:`url(${bg})`,
            backgroundSize:'cover',
            height:'100vh',
            
            backgroundPosition:'center ',
            paddingTop:'100px'

        }}>

<h1 style={{ color:'red', textAlign:'center',fontSize:'50px',marginTop:'100px'}}>Home</h1>
        </div>
        
      
    </div>
  )
}

export default Home
