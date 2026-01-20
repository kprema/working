import { useState } from "react"

const FormHandling = () =>{
    const [formData, setFormData] = useState({
        username:'',
        email:'',
        password:''
    })
    const handleSubmit = (e) =>{
        e.preventDefault();
        console.log(formData.email)
    }
    const handleInputChange=(event)=>{
        const {name, value} = event.target
        setFormData(values => ({...values, [name]:value}))
        console.log(formData)
    }
    return(<>
        <form onSubmit={handleSubmit}>
            <input 
                type="text"
                name="username"
                value={formData.username}
                onChange={handleInputChange}
                placeholder="Username"
                />
            <input 
                type="text"
                name="email"
                value={formData.email}
                onChange={(handleInputChange)}
                placeholder="Email"
            />
            <input 
                type="text"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                placeholder="Password"
            />
            <input type="submit"/>
        </form>
    </>)
}

//Handling forms in React involves managing state effectively, binding input values, preventing default form behaviors, and implementing submission logic. 

export default FormHandling