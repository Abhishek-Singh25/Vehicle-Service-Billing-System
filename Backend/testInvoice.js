import { Bike } from "./vehicle.js";
import { Invoice } from "./invoice.js";

const bike=new Bike("Hero Honda","CBZ Extreme","wb123");
const invoice=new Invoice("Abhishek Singh",bike);

invoice.addSparePart("Engine Oil",500,1);
invoice.addSparePart("Brake Shoe",250,2);
invoice.addSparePart("Spark Plug",225,1);
invoice.setLabourCharges(350);

console.log(invoice.generateBill());