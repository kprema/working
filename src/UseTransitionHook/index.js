import React, { useState, useTransition } from 'react';

function UseTransitionHook() {
  const [input, setInput] = useState('');
  const [list, setList] = useState([]);
  const [isLoading, startTranstion] = useTransition('');

  const handleChange = (e) => {
    const value = e.target.value;
    setInput(value);
    const late = 10000;
    const listItems = [];
    for (let i = 0; i <= late; i++) {
      listItems.push(value);
    }
    startTranstion(() => {
      setList(listItems);
    });
    console.log('rendered');
  };
  return (
    <div>
      <div>
        <input value={input} onChange={handleChange} />
        {isLoading ? (
          <div>Loading</div>
        ) : (
          <div>
            {list.map((item) => (
              <li
                style={{
                  backgroundColor: 'red',
                  color: 'yellow',
                  display: 'inline-block',
                  marginRight: 10,
                  marginBottom: 10,
                }}
              >
                {item}
              </li>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default UseTransitionHook;
