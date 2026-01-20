import { useUserContext } from '../UserContext';

const Unauthorized = () => {
  const { user } = useUserContext();
  return (
    <div>
      <h1>Unauthorized</h1>
      <b>The Current role is {user.role}</b>

      <p>You do not have permission to view this page.</p>
    </div>
  );
};

export default Unauthorized;
