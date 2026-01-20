import React, { useState } from 'react';
import Child from './Child';
import TodoChildToParent from './TodoChildToParent'

export default function ChildToParent() {
  
  const [data, setData] = useState();
  const [todoData, settodoData]=useState([])

  const getData = (data) => {
    setData(data);
  };
  const getTodoData=(todoData)=>{
    settodoData([...todoData,todoData])
    console.log(todoData)
  }

  const fruitsData = [
    {name:"apples", quantity:300},
    {name:"bananas", quantity:500},
    {name:"oranges", quantity:200},
    {name:"kiwi", quantity:150}
  ];

  return (
    <div>
      <b>Receving data from Child component </b>
      <div>{data}</div>

      <Child onSubmit={getData} fruitData={fruitsData}/>
      
      <TodoChildToParent sendArrayToParent={getTodoData}/>
      <b>Receving data from Todo Child component </b>
      <ul>
        {console.log(todoData)}
        {todoData.map((item, index) => <li key={index}>{item}</li>)}
      </ul>
    </div>
  );
}
