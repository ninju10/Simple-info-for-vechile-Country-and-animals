


import { useState,useEffect } from "react"



export default function Countries(){

    const [country_data, setCountry] = useState([])

    useEffect(() => {
      fetch('http://54.211.188.243/api/countries/',{
        method:"GET"
      })
      .then((res)=> res.json())
      .then(data=> {
         setCountry(data)
        console.log(data)})
      }
    , [])
    
    
    return(
        <>
                <article>
                <h1>Countries page</h1>
                {country_data.map((element)=>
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
