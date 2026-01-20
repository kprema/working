import React from 'react';
import { useState } from 'react';
export default function Search() {
  const [val, setVal] = useState('');
  const items = [
    { id: 1, name: 'Hello World' },
    { id: 2, name: 'Hello' },
    { id: 3, name: 'World' },
    { id: 4, name: 'Hi' },
  ];
  const handleChange = (e) => {
    setVal(e.target.value);
  };
  const handleSearch = (input) => {
    setVal(input);
  };
  return (
    <div>
      <input type="text" value={val} onChange={handleChange} />
      <button>Search</button>
      <div className="searchDropdown">
        <div className="selectPointer">
          {items &&
            items
              .filter((item) => {
                console.log(val);
                const searchItem = val.toLowerCase();
                const name = item.toLowerCase();

                return (
                  searchItem &&
                  name.startsWith(searchItem) &&
                  name !== searchItem
                );
              })
              .map((name) => (
                <div
                  onClick={() => {
                    handleSearch(name);
                  }}
                >
                  {name}
                </div>
              ))}
        </div>
      </div>
    </div>
  );
}
