import { useState, useEffect } from 'react';

const TodoList = () => {
  const [textVal, setTextVal] = useState();
  const [list, setList] = useState(['apple', 'banana']);
  const [editMode, setEditMode]=useState(false)

  const handleDelete = (index) => {
    const result = list.filter((item) => item !== index);
    setList(result);
  };

  const handleChange = (e) => {
    setTextVal(e.target.value);
  };

  const handleEdit = (data,index) => {
    setEditMode(editMode=>!editMode)
    setTextVal(data);
    console.log(index)
  };

  const handleAdd = () => {
    setList([...list, textVal]);
    setTextVal('');
  };

  const handleUpdate = () =>{
    setEditMode(editMode => !editMode)
    setList([...list, textVal]);
    setTextVal('');
  }

  return (
    <div>
      <h1>Todo List</h1>
      <input type="text" value={textVal} onChange={handleChange} />
      {editMode ? 
      (<button onClick={handleUpdate}>Update</button>) : 
      (<button onClick={handleAdd}>Add</button>)} 
      
      <ul>
        {list &&
          list.map((listitem, index) => (
            <li key={index}>
              <div>{listitem}</div>
              <button onClick={() => handleEdit(listitem)}>Edit</button>
              <button onClick={() => handleDelete(listitem)}>Delete</button>
            </li>
          ))}
      </ul>
    </div>
  );
};

export default TodoList;
