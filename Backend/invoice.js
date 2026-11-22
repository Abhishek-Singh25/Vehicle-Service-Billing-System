export class Invoice{
    #spareParts=[];
    #labourCharges=0;

    constructor(customerName,vehicle){
        this.customerName=customerName;
        this.vehicle=vehicle;
    }
    addSparePart(name,price,quantity){
        if(price<=0 || quantity<=0){
            throw new Error("price and quantity must be positive");
        }
        this.#spareParts.push({name,price,quantity});
    }
    setLabourCharges(amount){
        if(amount<0){
            throw new Error("Labour charges cannot be negative");
        }
        this.#labourCharges=amount;
    }
    getTotal(){
        const partsTotal=this.#spareParts.reduce(
            (total,part)=>total+part.price*part.quantity, 0
        );
        return partsTotal+this.#labourCharges;
    }
    generateBill(){
        return {
            customerName: this.customerName,
            vehicle: this.vehicle.registrationNumber,
            service: this.vehicle.getServiceDetails(),
            spareParts: this.#spareParts,
            labourCharges: this.#labourCharges,
            total: this.getTotal()
        };
    }
}