import { useEffect, useState } from "react"
import Child from "./Child"

const ParentToChild = () =>{
    const [datatoChild, setdatatoChild]= useState()
    const FetchData = () => {
        fetch('https://jsonplaceholder.typicode.com/todos')
        .then((res)=>res.json())
        .then(data => setdatatoChild(data))
    }
    useEffect(()=>{
        FetchData();
    },[])
    const fruits = [
        {name:"apples", quantity:300},
        {name:"bananas", quantity:500},
        {name:"oranges", quantity:200},
        {name:"kiwi", quantity:150}
      ];
      
      // Callback function to Group Elements
      function myCallback({ quantity }) {
        return quantity > 200 ? "ok" : "low";
      }
      
      // Group by Quantity
      const result = Object.groupBy(fruits, myCallback);

      let text ="These fruits are Ok: ";
      for (let [,y] of result.ok.entries()) {
        text += y.name + " " + y.quantity
      }

        text += "These fruits are low: ";
        for (let [,y] of result.low.entries()) {
            text += y.name + " " + y.quantity 
        }

    return(
        <>
        <p>{text}</p>
            <b>Parent to Children as a array of Object</b>
            <Child data={datatoChild}/>
        </>
    )
}
export default ParentToChild