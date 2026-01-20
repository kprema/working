import withAuthorization from '../withAuthorization';

const ConfigureSetting = () => {
  return (
    <div>
      <h1>Configure Setting</h1>
      <h1>Configure Setting</h1>
      <h1>Configure Setting</h1>
    </div>
  );
};

// export default ManageProducts;
export default withAuthorization(ConfigureSetting, 'configure_settings');
