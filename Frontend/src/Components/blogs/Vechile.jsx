
import { useState,useEffect } from "react"
import { API_BASE_URL } from "../../config"

export default function Vehicles(){

    const [vechile_data, setVechile] = useState([])

    useEffect(() => {
      fetch(`${API_BASE_URL}/api/vechiles/`,{
        method:"GET"
      })
      .then((res)=> res.json())
      .then(data=> {
        setVechile(data)
        console.log(data)})
      }
    , [])
    
    
    return(
        <>
              <article style={{padding:"12px"}}>
                <h1>Vechiles page</h1>
                {vechile_data.map((element)=>
                    <div key={element.id}>
                        <h2>{element.name}</h2>
                        <img src={element.photo} style={{width:"300px",heigh:"auto"}}></img>
                        <p>{element.description}</p>
                    </div>
                )}
            </article>
        </>
    )
}

