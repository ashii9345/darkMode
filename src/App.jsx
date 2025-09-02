  import react, { useState } from 'react'

function App() {
    const[val,setvalue]=useState(false)
    let change={
        backgroundColor:val?"white":"black",
        height:"100vh",
        width:"100%"
    }
    let change2={
        backgroundColor:val?"red":"white",
        color:val?"white":"red",
        padding:"10px 20px",
        borderRadius:"30px"
    }

  return (
    <>
    <div style={{...change,display:"flex",justifyContent:"center",alignItems:"center"}}>
        <button onClick={()=>{setvalue((prev)=>!prev)}} style={change2}>Click</button>
    </div>
    
    

    </>
  )
}

export default App