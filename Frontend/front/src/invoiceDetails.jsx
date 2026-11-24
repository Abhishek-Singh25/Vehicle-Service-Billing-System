import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";

function InvoiceDetails(){
    const {id}=useParams();
    const [invoice,setInvoice]=useState(null);
    const navigate=useNavigate();

    const fetchInvoice=async()=>{
        try{
            const response=await axios.get(`https://vehicle-service-billing-system.onrender.com/api/invoices/${id}`);
            setInvoice(response.data);
        }
        catch(error){
            console.log(error.message);
        }
    };
    useEffect(()=>{
        fetchInvoice();
    },[id]);

    return(
        <div>
            <div className="invoice-container">

            <div className="invoice-header">
            <img src="/heading1.png" alt="Abhishek Vehicle Service & Repair" />
            <p>Address: Kolkata-700028, West Bengal</p>
            <p>Contact: 123456789</p>
            </div>

            {invoice && (
                <div>
                    <div className="invoice-info">
                    <div className="invoice-section">
                    <h2>Invoice Details</h2>
                    <p>Invoice No: {invoice.invoiceNumber}</p>
                    <p>Invoice Date: {new Date(invoice.createdAt).toLocaleDateString("en-IN")}</p>
                    </div>

                    <div className="invoice-section">
                    <h2>Customer Details</h2>
                    <p>Name: {invoice.customer?.name}</p>
                    <p>Phone: {invoice.customer?.phone}</p>
                    </div>
                    </div>

                    <div className="vehicle-details">
                    <h2>Vehicle Details</h2>
                    <p>Type: {invoice.vehicle?.type}</p>
                    <p>Brand: {invoice.vehicle?.brand}</p>
                    <p>Model: {invoice.vehicle?.model}</p>
                    <p>Registration Number: {invoice.vehicle?.registrationNumber}</p>
                    </div>

                    <h2>Service Details</h2>
                    <p>Service: {invoice.service}</p>

                    <h2 style={{marginTop:"20px"}}>Spare Parts</h2>

                    <div className="home-table-style">
                    <table border="1" cellPadding="10" style={{margin:"auto", borderCollapse: "collapse"}}>
                        <thead>
                            <tr>
                                <th>Part Name</th><th>Price</th><th>Quantity</th><th>Subtotal</th>
                            </tr>
                        </thead>
                        <tbody>
                                {invoice.spareParts?.map((part,index)=>(
                                    <tr key={index}>
                                        <td>{part.name}</td>
                                        <td>₹ {part.price}</td>
                                        <td>{part.quantity}</td>
                                        <td>₹ {part.price*part.quantity}</td>
                                    </tr>
                                ))}
                        </tbody>
                    </table>
                    </div>

                    <h2 style={{marginTop:"20px"}}>Payment Details</h2>
                    <p>Labour Charges: ₹ {invoice.labourCharges}</p>
                    <h3 style={{marginBottom:"29px", color:"black"}}>Total Amount: ₹ {invoice.total}</h3>
                </div>
            )}
            </div>
            <div className="no-print">
            <button onClick={()=>navigate("/")} className="invoice-btn">
                Back to Invoice History
            </button>

            <button onClick={()=>window.print()} className="invoice-btn">
                Print Invoice
            </button>
            </div>
        </div>
    );
}

export default InvoiceDetails;
