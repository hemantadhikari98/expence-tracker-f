import {BrowserRouter,Routes,Route} from "react-router-dom";
import {ToastContainer} from 'react-toastify';
import Guard from "./Guard";
import { lazy, Suspense } from "react";
import Loader from "./components/Shared/loader";

const Homepage =  lazy(() =>import("./components/Home"));
const Signup =  lazy(() =>import("./components/Home/Signup"));
const PageNotFound =  lazy(() =>import("./components/PageNotFound"));
const AdminLayout = lazy(() =>import("./components/Admin/AdminLayout"));
const UserLayout =  lazy(() =>import("./components/User/UserLayout"));
const ForgotPassword = lazy(() =>import( "./components/Home/ForgotPassword"));
const Dashboard = lazy(() =>import( "./components/Shared/Dashboard"));
const Report =  lazy(() =>import("./components/Shared/Report"));
const Transactions = lazy(() =>import("./components/Shared/Transactions"));
const Users = lazy(() =>import("./components/Shared/Users"));

const App = () =>{
  return (
    <BrowserRouter>
    <Suspense fallback={<Loader/>}>
    <Routes>
      <Route path="/" element={<Homepage/>}/>
      <Route path="/signup" element={<Signup/>}/>
      <Route path="/forgot-password" element={<ForgotPassword/>}/>

      {/* admin realeted routes */}
      <Route path="/app/admin" element={<Guard endpoint="/api/user/session" role="admin"><AdminLayout/></Guard>}>
        <Route index element={<Dashboard/>}/>
        <Route path="dashboard" element={<Dashboard/>}/>
        <Route path="report" element={<Report/>}/>
        <Route path="users" element={<Users/>}/>
      </Route>

      {/* user realeted routes */}
      <Route path="/app/user" element={<Guard endpoint="/api/user/session" role="user"><UserLayout/></Guard>}>
        <Route index element={<Dashboard/>}/>
        <Route path="dashboard" element={<Dashboard/>}/>
        <Route path="report" element={<Report/>}/>
        <Route path="transactions" element={<Transactions/>}/>
      </Route>
      <Route path="/*" element={<PageNotFound/>}/>
    </Routes>
    </Suspense>
    <ToastContainer/>
    </BrowserRouter>
  )
}
export default App;
