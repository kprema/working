import { useState } from "react";

const TodoChildToParent = ({sendArrayToParent}) =>{
    const [data, setData] = useState()

    // const handleChange=(e)=>{
    //     setData(e.target.value)
    // }
    
    const handleSubmit=(e)=>{
        e.preventDefault();
        if (data.trim()) {
        sendArrayToParent(data)
        setData("")
        }
    }

    
    return(
        <>
            <b>Todo list from Child to Parent</b>
            <form onSubmit={handleSubmit}>
                <input type="text" placeholder="From child component"  onChange={(e)=>setData(e.target.value)}/>
                <button type="submit">Submit List</button>
            </form>
            
        </>
    )
}

export default TodoChildToParent