import React from 'react';
import { useState } from 'react';


function SelectBox(){
const [firstLevel, setFirstLevel] = useState([
  { name: "India", value: "IN", cities: ["Delhi", "Mumbai"] },
  { name: "Pak", value: "PK", cities: ["Lahore", "Karachi"] },
  { name: "Bangladesh", value: "BG", cities: ["Dhaka", "Chittagong"] }
]
)
return <div>
    <select>
        {firstLevel.map((country)=>{
            return <option value={country.value}>{country.name}</option>
        })}
    </select>
</div>;
}
export default SelectBox;