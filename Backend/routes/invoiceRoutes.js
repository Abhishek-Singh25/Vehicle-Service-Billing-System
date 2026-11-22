import express from "express";
const router=express.Router();
import Customer from "../models/Customer.js";
import InvoiceModel from "../models/InvoiceModel.js";
import {Bike,Scooter} from "../vehicle.js";
import { Invoice } from "../invoice.js";
import CounterModel from "../models/CounterModel.js";

router.post("/", async(req,res)=>{
    try{
        const {
            customerName,phone,vehicleType,brand,model,registrationNumber,spareParts,labourCharges
        }=req.body;

        if(!customerName?.trim() || !phone?.trim() || !["Bike","Scooter"].includes(vehicleType) ||
            !brand?.trim() || !model?.trim() || !registrationNumber?.trim() || !Array.isArray(spareParts)
            || !Number.isFinite(labourCharges) || labourCharges<0){
                return res.status(400).json({message:"Invalid Invoice Details"});
            }

        let customer=await Customer.findOne({phone});
        if(!customer){
            customer=await Customer.create({name: customerName, phone});
        }

        const VehicleClass=vehicleType==="Bike"?Bike:Scooter;
        const vehicle=new VehicleClass(brand,model,registrationNumber);
        const invoice=new Invoice(customer.name,vehicle);

        for(const part of spareParts){
            invoice.addSparePart(part.name,part.price,part.quantity)
        }

        invoice.setLabourCharges(labourCharges);
        const bill=invoice.generateBill();

        await CounterModel.updateOne(
            {name: "invoice"}, {$setOnInsert: {sequence: 1000}}, {upsert: true}
        );
        const counter=await CounterModel.findOneAndUpdate(
            {name:"invoice"}, {$inc: {sequence:1}}, {returnDocument:"after"}
        );
        const invoiceNumber=`INV-${counter.sequence}`;

        const savedInvoice=await InvoiceModel.create({
            invoiceNumber,
            customer: customer._id,
            vehicle: {type: vehicleType, brand, model, registrationNumber},
            service: bill.service,
            spareParts: bill.spareParts,
            labourCharges: bill.labourCharges,
            total: bill.total
        });

        res.status(201).json({message:"invoice create successfully", invoice:savedInvoice});
    }
    catch(error){
        res.status(400).json({message:error.message});
    }
});

router.get("/", async(req,res)=>{
    try{
        const invoices=await InvoiceModel.find()
        .populate("customer")
        .sort({createdAt: -1});

        res.status(200).json(invoices);
    }
    catch(error){
        res.status(500).json({message:error.message});
    }
});

router.get("/:id",async(req,res)=>{
    try{
        const invoice=await InvoiceModel.findById(req.params.id).populate("customer");
        if(!invoice){
            return res.status(404).json({message:"Invoice not found"});
        }
        res.status(200).json(invoice);
    }
    catch(error){
            res.status(500).json({message: error.message});
    }
});

router.delete("/:id", async(req,res)=>{
    try{
        const invoice=await InvoiceModel.findByIdAndDelete(req.params.id);
        if(!invoice){
            return res.status(404).json({message:"invoice not found"});
        }
        res.status(200).json({message:"invoice deleted successfully"});
    }
    catch(error){
        res.status(500).json({message:error.message});
    }
});

export default router;