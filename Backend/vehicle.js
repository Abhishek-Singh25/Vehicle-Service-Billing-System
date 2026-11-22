class Vehicle{
    constructor(brand,model,registrationNumber){
        this.brand=brand;
        this.model=model;
        this.registrationNumber=registrationNumber;
    }
    getServiceDetails(){
        return "General vehicle servicing";
    }
}

export class Bike extends Vehicle{
    getServiceDetails(){
        return "Bike servicing and chain inspection";
    }
}

export class Scooter extends Vehicle{
    getServiceDetails(){
        return "scooter servicing and belt inspection";
    }
}