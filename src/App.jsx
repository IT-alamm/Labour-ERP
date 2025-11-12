import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import './App.css'
import Register from './components/Register'
import DeleteProduct from "./components/DeleteProduct";
import Delete from "./components/Delete";
import LabourERP from "./components/LabourERP";
import ThikdarERP from "./components/ThikadarERP";
import AddLabour from "./components/AddLabour";
import AddExpense from "./components/AddExpense";
import DeleteLabour from "./components/DeleteLabour";
import Sidebar from "./components/SideBar";


function App() {
  

  return (
     <Router>
      <nav className="p-4 bg-gray-200 flex justify-center gap-4">
        {/* <Link to="/">Add Product</Link>
        <Link to="/delete">Delete Product</Link> */}
        <Link to="/labour-erp">Labour-ERP</Link>
        <Link to="/thikdar-erp">Thikdar-ERP</Link>
        <Link to="/sidebr">SideBar</Link>
        

      </nav>

      <Routes>
        <Route path="/" element={<Register />} />
        <Route path="/delete" element={<DeleteProduct />} />
        <Route path="/labour-erp" element={<LabourERP/>} />
        <Route path="/thikdar-erp" element={<ThikdarERP/>} />
        <Route path="/add-labour" element={<AddLabour />} />
         <Route path="/add-expense" element={<AddExpense />} />
         <Route path="/delete-labour" element={<DeleteLabour />} />
         <Route path="/sidebr" element={<Sidebar/>} />

      </Routes>

      <Delete/>
    </Router>

    

    
  )
}

export default App
