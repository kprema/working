import {useState, useEffect} from 'react'

function NestedRouting(){
    const [data,setData]= useState()
    const fetchData=()=>{
        fetch('https://jsonplaceholder.typicode.com/todos')
            .then((res)=>res.json())
            .then((data)=>setData(data))
    }
    useEffect(()=>{
        fetchData()
    })
    return(
        <ul>
        {data && data.map(item=>{
            return<li key={item.id}>{item.title}</li>
        })}
        </ul>
    )
    // const [value,setValue]= useState(0)
    // const updateValue=()=>{
    //     setValue(value+1)
    // }

    // const handleClick=()=>{
    //     updateValue()
    //     updateValue()
    //     updateValue()
    //     console.log('value is :',value)
    // }
    // return(
        
    //     <>
    //         <p>Test</p>
    //         <button onClick={()=>handleClick()}>Click me</button>
    //     </>

    // )
    // const [value, setValue]= useState()
    // const handleClick=(e)=>{
    //     setValue(e.target.value)
    // }
    // return (
    //     <div className="App">
    //     <p>{value}</p>
    //     <input type="text" onChange={handleClick}/>
    // </div>
    //   );
}
export default NestedRouting