import {useEffect, useState} from 'react'


const Child1 = ({promiseFunction}) =>{
    let [error, setError] = useState()
    
    const async1 = new Promise((res, rej) =>{
        setTimeout(()=>{
            res("Promise Resolved")
        },0)
    })
    
    return(
        <div style={{ border: '1px solid #ccc', padding: '10px', margin: '10px', width: '300px' }}>
        <p>Child Component</p>
        {error && <div style={{border:'1px solid red'}}>{error}</div>}
        </div>
    )
}

export default Child1;

