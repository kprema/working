import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { updateUser } from './UserReducer';
import { useParams, useNavigate } from 'react-router-dom';

const Edit = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const users = useSelector((state) => state.users);

  const { id } = useParams();
  const existingUser = users.filter((f) => f.id === id);

  const { name, email } = existingUser;
  console.log(name, email);
  const [uname, setName] = useState(name);
  const [uemail, setEmail] = useState(email);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(updateUser({ id: id, name: uname, email: uemail }));
    navigate('/');
  };
  return (
    <div>
      <h1>Update the value</h1>
      <form onSubmit={handleSubmit}>
        <label>Name</label>
        <input
          type="text"
          onChange={(e) => setName(e.target.value)}
          value={uname}
        />
        <br />
        <br />
        <label>Age</label>
        <input
          type="text"
          onChange={(e) => setEmail(e.target.value)}
          value={uemail}
        />
        <button type="submit">Update User</button>
      </form>
    </div>
  );
};

export default Edit;
