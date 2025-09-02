
import './App.css';
import AddExpenses from './components/AddExpenses';
import Dashboard from './components/Dashboard';
import Expenses from './components/Expenses';
import Home from './components/Home';
import Login from './components/Login';
import NotFound from './components/NotFound';
import Profile from './components/Profile';
import ProtectedRoute from './components/ProtectedRoute';
import SignUp from "./components/SignUp"
import { BrowserRouter, Routes, Route } from "react-router-dom";
function App() {
  return (
    <div >
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Login />} ></Route>
          <Route path='/login' element={<Login />} ></Route>
          <Route path='/register' element={<SignUp />} ></Route>
          <Route path="/home" element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }>
            <Route index element={<Dashboard />} />
            <Route path="profile" element={<Profile />} />
            <Route path="addExpenses" element={<AddExpenses />} />
            <Route path="expenses" element={<Expenses />} />
          </Route>
          <Route path='*' element={<NotFound/>}></Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
