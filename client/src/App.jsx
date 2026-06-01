import {BrowserRouter as Router , Routes , Route} from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import OTP from './pages/OTP';
import ResetPassword from './pages/ResetPassword';
import { ToastContainer } from 'react-toastify';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import { getUser } from './store/slices/authSlice';
import { fetchAllUsers } from './store/slices/userSlice';
import { fetchAllBooks } from './store/slices/bookSlice';
import { fetchUserBorrowedBooks } from './store/slices/borrowSlice';

const App = () => {

  const dispatch = useDispatch();

const { user, isAuthenticated, loading } = useSelector((state) => state.auth);

useEffect(() => {
  dispatch(getUser());
  dispatch(fetchAllBooks());
}, [dispatch]);

useEffect(() => {
  if (!loading && isAuthenticated && user?.role === "User") {  
    dispatch(fetchUserBorrowedBooks());
  }
  if (!loading && isAuthenticated && user?.role === "Admin") {  
    dispatch(fetchAllUsers());
  }
}, [isAuthenticated, user, dispatch, loading]);  
 
  return <Router>
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/login' element={<Login />} />
      <Route path='/register' element={<Register />} />
      <Route path='/password/forgot' element={<ForgotPassword />} />
      <Route path='/otp-verification/:email' element={<OTP />} />
      <Route path='/password/reset/:token' element={<ResetPassword />} />
    </Routes>
      <ToastContainer theme='dark' />
  </Router>
};

export default App;
