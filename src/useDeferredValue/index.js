import React, { useState, useTransition } from 'react';

function UseTransitionHook() {
  const [input, setInput] = useState('');

  const handleChange = (e) => {
    const value = e.target.value;
    setInput(value);
  };
  const defferedInput = React.useDeferredValue(input);
  const list = React.useMemo(() => {
    const late = 10000;
    const listItems = [];
    for (let i = 0; i <= late; i++) {
      listItems.push(defferedInput);
    }
    return listItems;
  }, [defferedInput]);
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
