import Counter from '../LSP/Counter'
import FancyCounter from './FancyCounter';

const LSP = () =>{
    return(
        <div style={{width:1000, border:'1px solid green',display:'flex', justifyContent:'space-evenly', alignItems: 'center',margin:'0 auto', alignContent:'space-between'}}>
            <div>
                <h5>Counter</h5>
                <Counter />
            </div>
            <div> 
                <h5>Fancy Counter</h5>
                <FancyCounter />
            </div>
       </div>
    )
}

export default LSP;

//By ensuring that the enhanced component maintains the same interface and behavior as the original component.
//HOCs can comply with the Liskov Substitution Principle.