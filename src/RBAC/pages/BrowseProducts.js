import withAuthorization from '../withAuthorization';
import { useUserContext } from '../UserContext';

const BrowseProducts = () => {
  const { user } = useUserContext();

  return (
    <div>
      <h1>{user.role}</h1>
      <p>Only accessible by users with 'browse_products' permission.</p>
    </div>
  );
};

// export default ManageProducts;
export default withAuthorization(BrowseProducts, 'browse_products');
