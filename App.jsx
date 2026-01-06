import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import Books from "./pages/Books";
import BookDetails from "./pages/BookDetails";
import Profile from "./pages/Profile";
import AdminDashboard from "./pages/AdminDashboard";
import ManageUsers from "./pages/ManageUsers";
import ManageBooks from "./pages/ManageBooks";
import AdminRentals from "./pages/AdminRentals";   // ⭐ NEW

export default function App(){
 return(
  <Routes>
   <Route path="/" element={<Login/>}/>
   <Route path="/register" element={<Register/>}/>
   <Route path="/home" element={<Home/>}/>
   <Route path="/books" element={<Books/>}/>
   <Route path="/book/:id" element={<BookDetails/>}/>
   <Route path="/profile" element={<Profile/>}/>
   <Route path="/admin" element={<AdminDashboard/>}/>
   <Route path="/admin/users" element={<ManageUsers/>}/>
   <Route path="/admin/books" element={<ManageBooks/>}/>
   <Route path="/admin/rentals" element={<AdminRentals/>}/>  {/* RENTALS */}
  </Routes>
 )
}
