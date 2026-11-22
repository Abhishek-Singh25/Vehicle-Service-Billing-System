import mongoose from "mongoose";

const counterSchema=new mongoose.Schema({
    name:{type:String, required:true, unique:true},
    sequence:{type:Number, default:1000}
});

const CounterModel=mongoose.model("Counter",counterSchema);
export default CounterModel;