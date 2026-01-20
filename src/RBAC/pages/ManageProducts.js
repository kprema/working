import withAuthorization from '../withAuthorization';

const ManageProducts = () => {
  return (
    <div>
      <h1>Manage Products</h1>
      <p>Only accessible by users with ADMIN or SELLER permission.</p>
    </div>
  );
};

// export default ManageProducts;
export default withAuthorization(ManageProducts, 'manage_products');
