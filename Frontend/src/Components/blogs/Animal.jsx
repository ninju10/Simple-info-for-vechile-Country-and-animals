import { useState,useEffect } from "react"
import { API_BASE_URL } from "../../config"

export default function Animal(){

    const [animal_data, setAnimal] = useState([])

    useEffect(() => {
      fetch(`${API_BASE_URL}/api/animals/`,{
        method:"GET"
      })
      .then((res)=> res.json())
      .then(data=> {
        setAnimal(data)
        console.log(data)})
      }
    , [])
    
    
    return(
        <>
                <h2>Animal page</h2>
                {animal_data.map((element) => (
                    <div key={element.id}>
                        <h3>{element.name}</h3>
                        <img src={element.photo}  style ={{width:"300px", height: "auto"}}/>
                        <p>{element.description}</p>
                    </div>
                ))}
        </>
    )
}