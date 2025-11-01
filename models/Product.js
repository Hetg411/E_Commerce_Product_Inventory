let mongoose=require("mongoose");

let Schema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    image:{
        filename:String,
        url:String
    },
    description:{
        type:String,
        required:true
    },
    catagory:{
        type:String,
        required:true
    },
    Brand:{
        type:String,
        required:true
    },
    price:{
        type:Number,
        required:true
    },
    disscount:{
        type:Number,
        required:true
    },
    rating:{
        type:Number
    }
})

let mod=new mongoose.model("mod",Schema)

module.exports=mod;