import { useState } from "react";

const Interview = () =>{
  const [input, setInput] = useState();
  const [data, setData] = useState(['apple','banana']);
  const [complete, setComplete] = useState("Not Complete");

  const handleComplete=(completeitem,index)=>{
    console.log(completeitem,index) 
  }
  const handleChange = (e) => {
    setInput(e.target.value);
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    if(!data.includes(input)){ // or we can use some() to test the condition
      setData([...data,input]);
      setInput('')
    }
    setInput('')
  };
  const handleDelete=(removeitem)=>{
    const removeItem = data.filter((item)=>item!==removeitem)
    setData(removeItem)
  }
  const handleEdit=(edititem,index)=>{
    console.log(edititem,index)
    setInput(edititem)
    console.log("input before edit", input)
    // if(input !== edititem){
    //   console.log("input", input, data[index])
    //   console.log(data)
      // console.log(data.splice(1,0,"Lemon"))
      // let newValue=data.splice(data[index],1,edititem
      // setData(newValue)

    // }
  }
  return (
    <div className="App">
      <form onSubmit={handleSubmit}>
        <input type="text" onChange={(e) => handleChange(e)} value={input}/>
        <button type="submit">
          Add
        </button> 
      </form>
      <select><option>Complete</option><option>Not Complete</option></select>
      <ul>{data && data.map((item,i)=>{
        return<li key={i}>
            {item}
            <button type="submit" onClick={()=>handleDelete(item)}>Delete</button>
            <button type="submit" onClick={()=>handleEdit(item,i)}>Edit</button>
            <button type="submit" onClick={()=>handleComplete(item,i)}>Done</button>
        </li>
      })}
      </ul>

    </div>
  );
}

export default Interview