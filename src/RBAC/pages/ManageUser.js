import withAuthorization from '../withAuthorization';

const ManageUser = () => {
  return (
    <div>
      <h1>Manage User</h1>
      <p>
        Only accessible by users with 'ADMIN ROLE -- MANAGE USER' permission.
      </p>
    </div>
  );
};

// export default ManageProducts;
export default withAuthorization(ManageUser, 'manage_users');
