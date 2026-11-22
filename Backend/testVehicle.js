import { Bike, Scooter } from "./vehicle.js";

const bike=new Bike("Hero Honda","CBZ Extreme","WB123");
const scooter=new Scooter("Honda","Activa i","WB121");

console.log(bike.registrationNumber);
console.log(bike.getServiceDetails());

console.log(scooter.registrationNumber);
console.log(scooter.getServiceDetails());