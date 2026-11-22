import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Routes, Route } from "react-router-dom";
import InvoiceDetails from "./invoiceDetails";

function App(){
  const [customerName, setCustomerName]=useState("");
  const [phone, setPhone]=useState("");
  const [vehicleType, setVehicleType]=useState("Bike");
  const [brand, setBrand]=useState("");
  const [model, setModel]=useState("");
  const [registrationNumber, setRegistrationNumber]=useState("");
  const [spareParts, setSpareParts]=useState([{name:"", price:"", quantity:1}]);
  const [labourCharges, setLabourCharges]=useState("");
  const [invoices, setInvoices]=useState([]);
  const [searchTerm, setSearchTerm]=useState("");
  const navigate=useNavigate();

  const addSparePart=()=>{
    setSpareParts([...spareParts,{name:"",price:"",quantity:1}]);
  };

  const handleSubmit=async()=>{
    try{
      const invoiceData={customerName,phone,vehicleType,brand,model,registrationNumber,
        spareParts: spareParts.map((part)=>({
          name: part.name,
          price: Number(part.price),
          quantity: Number(part.quantity)
        })), labourCharges: Number(labourCharges)
      };
      const response=await axios.post("https://vehicle-service-billing-system.onrender.com/api/invoices",invoiceData);
      setCustomerName("");
      setPhone("");
      setVehicleType("Bike");
      setBrand("");
      setModel("");
      setRegistrationNumber("");
      setSpareParts([{name:"",price:"",quantity:1}]);
      setLabourCharges("");
      alert("Invoice created successfully");
      fetchInvoices();
      console.log(response.data);
    }
    catch(error){
      alert(error.response?.data?.message || "something went wrong");
    }
  };

  const fetchInvoices=async()=>{
    try{
      const response=await axios.get("https://vehicle-service-billing-system.onrender.com/api/invoices");
      setInvoices(response.data);
    }
    catch(error){
      console.log(error.message);
    }
  }

  const handleDelete=async(id)=>{
      try{
        const confirmDelete=window.confirm("Are you sure you want to delete this invoice ?");
        if(!confirmDelete){
          return;
        }
        await axios.delete(`https://vehicle-service-billing-system.onrender.com/api/invoices/${id}`);
        alert("Invoice deleted successfully");
        fetchInvoices();
      }
      catch(error){
        alert(error.response?.data?.message || "Something went wrong");
      }
  };

  useEffect(()=>{
    fetchInvoices();
  },[]);

  return(
    <Routes>
      <Route path="/" element={
        <div>
      <img src="heading.png" alt="Vehicle Service and Repair Billing" className="home-img" />
      <h2 style={{marginTop:"10px"}}>Customer Details</h2>

      <input type="text"
      placeholder="Customer Name" value={customerName} onChange={(e)=>setCustomerName(e.target.value)} />

      <input type="text"
      placeholder="Phone Number" value={phone} onChange={(e)=>setPhone(e.target.value)} />

      <h2 style={{marginTop:"20px"}}>Vehicle Details</h2>

      <select value={vehicleType} onChange={(e)=>setVehicleType(e.target.value)}>
        <option value="Bike">Bike</option>
        <option value="Scooter">Scooter</option>
      </select>

      <input type="text"
      placeholder="Brand" value={brand} onChange={(e)=>setBrand(e.target.value)} />

      <input type="text"
      placeholder="Model" value={model} onChange={(e)=>setModel(e.target.value)} />

      <input type="text" placeholder="RegistrationNumber" value={registrationNumber}
      onChange={(e)=>setRegistrationNumber(e.target.value)}/>

      <h2 style={{marginTop:"20px"}}>Spare Parts</h2>

      {spareParts.map((part,index)=>(
        <div key={index}>

          <input type="text" placeholder="Part Name" value={part.name}
          onChange={(e)=>{
            const updatedParts=[...spareParts];
            updatedParts[index].name=e.target.value;
            setSpareParts(updatedParts);
          }}/>

          <input type="number" placeholder="Price" value={part.price}
          onChange={(e)=>{
            const updatedParts=[...spareParts];
            updatedParts[index].price=e.target.value;
            setSpareParts(updatedParts);
          }}/>

          <input type="number" placeholder="Quantity" min="1" value={part.quantity}
          onChange={(e)=>{
            const updatedParts=[...spareParts];
            updatedParts[index].quantity=e.target.value;
            setSpareParts(updatedParts);
          }}
          />
        </div>
      ))}

      <button onClick={addSparePart} className="form-btn">
        + Add Spare Part
      </button>

      <h2 style={{marginTop:"20px"}}>Labour Charges</h2>

      <input type="number" placeholder="Labour Charges" value={labourCharges}
      onChange={(e)=>setLabourCharges(e.target.value)}/>

      <button onClick={handleSubmit} className="form-btn">
        Create Invoice
      </button>

      <h2 style={{marginTop:"40px"}}>Invoice History</h2>

      <input type="text" placeholder="Search by Invoice Number and Name" value={searchTerm}
        onChange={(e)=>setSearchTerm(e.target.value)}
        className="search"
      />

<div className="home-table-style">
<table border="1" cellPadding="10" style={{margin:"auto", borderCollapse:"collapse", marginBottom:"45px"}}>
    <thead>
        <tr>
            <th>Customer</th>
            <th>Phone</th>
            <th>Vehicle</th>
            <th>Registration No.</th>
            <th>Service</th>
            <th>Total</th>
            <th>Delete</th>
        </tr>
    </thead>

    <tbody>
        {invoices.filter((invoice)=>invoice.invoiceNumber?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          invoice.customer?.name?.toLowerCase().includes(searchTerm.toLowerCase()))
          .map((invoice) => (
            <tr key={invoice._id} onClick={()=>navigate(`/invoice/${invoice._id}`)} style={{cursor:"pointer"}}>
                <td>{invoice.customer?.name}</td>
                <td>{invoice.customer?.phone}</td>
                <td>
                    {invoice.vehicle?.brand} {invoice.vehicle?.model}
                </td>
                <td>{invoice.vehicle?.registrationNumber}</td>
                <td>{invoice.service}</td>
                <td>₹{invoice.total}</td>
                <td>
                  <button onClick={(e)=>{
                    e.stopPropagation();
                    handleDelete(invoice._id);
                  }}>
                    X
                  </button>
                </td>
            </tr>
        ))}
        {invoices.filter((invoice)=>invoice.invoiceNumber?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          invoice.customer?.name?.toLowerCase().includes(searchTerm.toLowerCase())
          ).length===0 && (<tr><td colSpan="7">No Invoice Found</td></tr>)}
    </tbody>
</table>
</div>
    </div>
      }/>
      <Route path="/invoice/:id" element={<InvoiceDetails/>}/>
    </Routes>
  );
}

export default App;
