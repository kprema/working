import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { deleteUser } from './UserReducer';

const Todo = () => {
  const data = useSelector((state) => state.users);
  const dispatch = useDispatch();
  const handleDelete = (id) => {
    dispatch(deleteUser({ id }));
  };
  return (
    <>
      <h1>TODO App</h1>
      <Link to="/Add">
        <button>Add new User</button>
      </Link>
      <table>
        {data &&
          data.map((data) => {
            return (
              <tr key={data.id}>
                <td>{data.id}</td>
                <td>{data.name}</td>
                <td>{data.age}</td>
                <td>
                  <Link to={`/Edit/${data.id}`}>
                    <button>Edit</button>
                  </Link>
                </td>
                <td>
                  <button onClick={() => handleDelete(data.id)}>delete</button>
                </td>
              </tr>
            );
          })}
      </table>
    </>
  );
};
export default Todo;
