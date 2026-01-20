import { useUserContext } from '../UserContext';
// import { roles } from '../APIData';
const Home = () => {
  const { user, login } = useUserContext();

  // const login = (role) => {
  //   console.log(role);
  //   setUser({
  //     role: role,
  //     permissions: roles[role],
  //   });
  //   console.log(user);
  // };

  return (
    <div>
      <h1>Home</h1>
      <p>Current role: {user.role}</p>
      <button onClick={() => login('admin')}>Login as Admin</button>
      <button onClick={() => login('seller')}>Login as Seller</button>
      <button onClick={() => login('customer')}>Login as Customer</button>
    </div>
  );
};

export default Home;
