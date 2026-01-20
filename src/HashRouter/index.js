import {
  // HashRouter,
  Routes,
  Route,
  Link,
  BrowserRouter,
  // MemoryRouter,
} from 'react-router-dom';
import Student from './Student';
import Employee from './Employee';
import ProtectedRoute from './ProtectedRoute';
import Login from './Login';
const HashRouterComponent = () => {
  return (
    <div>
      {/* <h1>Hash Router</h1> */}
      <HashRouter>
        <nav>
          <ul>
            <li>
              <Link to="/employee">Employee</Link>
            </li>
            <li>
              <Link to="/student">Student</Link>
            </li>
          </ul>
        </nav>
        <Routes>
          <Route path="/employee" element={<Employee />} />
          <Route path="/student" element={<Student />} />
        </Routes>
      </HashRouter>

      <BrowserRouter>
        <h1>Browser Router</h1>
        <nav>
          <ul>
            <li>
              <Link to="/employee">Employee</Link>
            </li>
            <li>
              <Link to="/student">Student</Link>
            </li>
          </ul>
        </nav>
        <Routes>
          <Route path="/employee" element={<Employee />} />
          <Route path="/login" element={<Login />} />
          <ProtectedRoute>
            <Route path="/student" element={<Student />} />
          </ProtectedRoute>
        </Routes>
      </BrowserRouter>

      <MemoryRouter>
        <h1>Memory Router</h1>
        <nav>
          <ul>
            <li>
              <Link to="/employee">Employee</Link>
            </li>
            <li>
              <Link to="/student">Student</Link>
            </li>
          </ul>
        </nav>
        <Routes>
          <Route path="/employee" element={<Employee />} />
          <Route path="/student" element={<Student />} />
        </Routes>
      </MemoryRouter>
    </div>
  );
};

export default HashRouterComponent;
