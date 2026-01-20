import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { UserProvider } from './UserContext';
import Home from './pages/Home';
import ManageProducts from './pages/ManageProducts';
import Unauthorized from './pages/Unauthorized';
import BrowseProducts from './pages/BrowseProducts';
import ManageUser from './pages/ManageUser';
import ConfigureSetting from './pages/ConfigureSetting';

const RBAC = () => {
  return (
    <UserProvider>
      <BrowserRouter>
        <Routes>
          <Route exact path="/" element={<Home />} />
          {/* Admin & Seller have the access */}
          <Route path="/manage-products" element={<ManageProducts />} />

          {/* CUSTOMER have the access */}
          <Route path="/browse-products" element={<BrowseProducts />} />

          {/* ADMIN have the access */}
          <Route path="/manage-user" element={<ManageUser />} />
          <Route path="/configure-settings" element={<ConfigureSetting />} />

          <Route path="/unauthorized" element={<Unauthorized />} />
        </Routes>
      </BrowserRouter>
    </UserProvider>
  );
};

export default RBAC;
