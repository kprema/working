import {useState} from 'react';
import Message from './Message';

const Form = ({ onSubmit }) => {
    const initialState = {
        name: "",
        email: "",
        phone: "",
        blog: ""
    };

    const [valid, setValid] = useState(false);
    
    const [values, setValues] = useState(initialState);
    const [errors, setErrors] = useState({});
    const [submitted, setSubmitted] = useState(false);

    const validate = () => {
        const newErrors = {};

        if (!values.name.trim()) {
            newErrors.name = "Name is required";
        }

        if (!values.email) {
            newErrors.email = "Email is required";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
            newErrors.email = "Invalid email";
        }

        if (!values.phone) {
            newErrors.phone = "Phone number is required";
        } else if (!/^[0-9]{10}$/.test(values.phone)) {
            newErrors.phone = "Phone must be 10 digits";
        }

        if (!values.blog) {
            newErrors.blog = "Blog URL is required";
        } else if (!/^(https?:\/\/)?([\w]+\.)+[a-z]{2,}(\/\S*)?$/.test(values.blog)) {
            newErrors.blog = "Invalid URL";
        }

        setErrors(newErrors);
        if(Object.keys(newErrors).length === 0){
            setValid(true);
        } else {
            setValid(false);
        }   
        return Object.keys(newErrors).length === 0;
        
    };

    const handleChange = (e) => {
        setValues({ ...values, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("outside:", values);
        if(validate()) {
        onSubmit(values); 
        setValues(initialState);
        }
    };
    const isValid = submitted && Object.keys(errors).length === 0;
  return (
    <div className="row">
      <h1 className="text-center">Form Validation</h1>
      <form onSubmit={handleSubmit}>
        <label>
          <h3 aria-label="Name">Name:</h3>
          <input type="text" name="name" data-testid='name-input' onChange={handleChange} value={values.name}/>
        </label>

        <label>
          <h3 aria-label="Email">Email:</h3>
          <input type="email" name="email"  data-testid='email-input' onChange={handleChange} value={values.email}/>
        </label>

        <label>
          <h3 aria-label="Phone">Phone:</h3>
          <input type="number" name="phone" data-testid='phone-input' onChange={handleChange} value={values.phone}/>
        </label>

        <label>
          <h3 aria-label="URL">Blog URL:</h3>
          <input type="url" name="blog" data-testid='url-input' onChange={handleChange} value={values.blog}/>
        </label>

        <div className="small-6 small-centered text-center columns">
          <button
            data-testid="btn"
            className="button success expand round text-center"
          >
            Verify
          </button>
        </div>
      </form>
      <Message data={isValid ? "Form is Complete" : "Form is InComplete."} />
    </div>
  );
};

export default Form
