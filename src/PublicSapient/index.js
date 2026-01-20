import { useState, useEffect } from "react";

const PublicSapient = () =>{
    const [data,setData] = useState([])
    const getData = async() =>{
        try{
            const fetchdata=await fetch("https://pokeapi.co/api/v2/pokemon") //get the url to fetch
            const res = await fetchdata.json()
            const firstURLdata = res.results
           
            const detailURL = firstURLdata.map((item)=>{
                return fetch(item.url).then(res => res.json()).then(data => data.abilities)// fetch the second URL
            })
            const details= await Promise.all(detailURL)
            
            const outputData = details.map((item)=> {
                return item.map(i=>i.ability.name)
            })
            setData(outputData)
        }
        catch(err){
            console.log("Error",err)
        }
    }
    useEffect(()=>{
        getData()
    },[])
    return(
        <div>
            <b>Nested Fetch</b>
            <select>
                {data && data.map(item =>{
                    return(
                        <option key={item.id}>{item.url}</option>
                    )
                })}
            </select>
            
        </div>
    )
}
export default PublicSapient