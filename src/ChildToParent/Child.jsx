import React, { useState } from 'react';

export default function Child(props) {
  const [data, setData] = useState();
  const {fruitData}=props

  const handleChange = (e) => {
    setData(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    props.onSubmit(data);
  };

  const handleClick = (e) => {
    setData(e.target.innerText);
    props.onSubmit(data);
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input type="text" onChange={handleChange} />
        <button type="submit">Send Data</button>
      </form>
      
      <ul>
        <li onClick={(e) => handleClick(e)}>Test Data</li>
      </ul>

      <b>Receving data from Parent</b>
      <ul>
        {fruitData.map(({name,quantity})=> <li>{name}====={quantity}</li>)}
      </ul>
    </div>
  );
}
