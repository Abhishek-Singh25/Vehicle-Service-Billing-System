import mongoose from "mongoose";

const invoiceSchema=new mongoose.Schema({
    invoiceNumber: {type: String, unique: true, required: true},
    customer: {type: mongoose.Schema.Types.ObjectId, ref: "Customer", required: true},
    vehicle: {
        type: {type: String, enum: ["Bike","Scooter"], required: true},
        brand: String,
        model: String,
        registrationNumber: String
    },
    service: {type: String, required: true},
    spareParts: [{name: String, price: Number, quantity: Number}],
    labourCharges: {type: Number, required: true},
    total: {type: Number, required: true}
}, {timestamps: true});

const InvoiceModel=mongoose.model("Invoice",invoiceSchema);

export default InvoiceModel;