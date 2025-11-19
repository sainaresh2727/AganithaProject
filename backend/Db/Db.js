require("dotenv").config()

let Mongoose=require("mongoose")
function DbConnect(){
    Mongoose.connect(process.env.URI)
    .then(()=>{
        console.log("Db Connected Successfully");
        
    })
    .catch(()=>{
        console.log("Db Not Connected");
        
    })
}

module.exports=DbConnect