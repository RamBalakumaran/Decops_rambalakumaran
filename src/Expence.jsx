import { useEffect, useState } from "react";

function Expence(){
    const [id,setId]=useState();
    const [title,setTitle]=useState();
    const [url,setUrl]=useState();
    // const [exp,setExp]=useState(0);
    // const [status,setStatus]=useState("");
    
    useEffect(()=>{
       const res=fetch('https://jsonplaceholder.typicode.com/photos/1')
      .then(response => response.json())
      .then(json =>{ setId(json.id)
        setTitle(json.title)
    setUrl(json.url)})
      
    },[]
    )
    
// console.log(amount);
    
    

    return(<>
    <h1>Expence Tracker</h1>
    {/* <input type="number" 
           value="id"
           placeholder="enter your Id"
           onChange={(e)=>{setId(e.target.value)}}
    /> */}
        {/* <input type="number" 
           value="exp"
           placeholder="enter your expence amount"
           onChange={(e)}
    /> */}
<h1>{id}</h1>
<h1>{title}</h1>
<h1>{url}</h1>
<img src="{url}"/>
<ul>
{/* {
    amount.map((l)=>(
        <li key={l.id}>{l.title}</li>
    ))
} */}
</ul>
    </>);
}
export default Expence;