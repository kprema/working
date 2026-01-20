import { useUserContext } from './UserContext';
import { Navigate } from 'react-router-dom';

const withAuthorization = (WrappedComponent, requiredPermission) => {
  console.log(requiredPermission);

  return (props) => {
    const { user } = useUserContext();
    {
      console.log(user.role + 'HOC');
    }
    if (user.permissions.includes(requiredPermission)) {
      console.log(user.role);
      return <WrappedComponent {...props} />;
    } else {
      console.log(user.role);
      return <Navigate to="/unauthorized" />;
    }
  };
};

export default withAuthorization;
