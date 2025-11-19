let Mongoose=require("mongoose")
let Schema=new Mongoose.Schema({
    OriginalUrl:{
        type:String,
        required:true
    },
     CustomCode:{
        type:String,
    },
})

let Model=Mongoose.model("ConvertUrl",Schema)

module.exports=Model