import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import BookTable from "./pages/BookTable";
import MyReservations from "./pages/MyReservations";
import AdminDashboard from "./pages/AdminDashboard";
import ProtectedRoute from "./components/ProtectedRoute";


function App() {

  return (

    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route 
          path="/" 
          element={<Login />} 
        />


        <Route 
          path="/register" 
          element={<Register />} 
        />


        <Route

path="/dashboard"

element={

<ProtectedRoute>

<Dashboard/>

</ProtectedRoute>

}

/>


        <Route

path="/book"

element={

<ProtectedRoute>

<BookTable/>

</ProtectedRoute>

}

/>


       <Route

path="/my-reservations"

element={

<ProtectedRoute>

<MyReservations/>

</ProtectedRoute>

}

/>


        <Route

path="/admin"

element={

<ProtectedRoute adminOnly>

<AdminDashboard/>

</ProtectedRoute>

}

/>

      </Routes>

    </BrowserRouter>

  );

}


export default App;