import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addUser } from './UserReducer';
import { useNavigate } from 'react-router-dom';

const Add = () => {
  const [name, setName] = useState();
  const [email, setEmail] = useState();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const users = useSelector((state) => state.users);
  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(addUser({ name, email, id: users[users.length - 1].id + 1 }));
    navigate('/');
  };
  return (
    <div>
      <h1>Add the New User</h1>
      <form onSubmit={handleSubmit}>
        <label>Name</label>
        <input
          type="text"
          onChange={(e) => setName(e.target.value)}
          value={name}
        />
        <br />
        <br />
        <label>Email</label>
        <input
          type="text"
          onChange={(e) => setEmail(e.target.value)}
          value={email}
        />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default Add;
