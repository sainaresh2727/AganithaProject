require("dotenv").config()

let Express=require("express")
let App=Express()
let Cors=require("cors")
App.use(Express.json())
App.use(Cors())


let DbConnect=require("./Db/Db")
DbConnect()

let Model=require("./Model/Model")



//FUNCTION FOR VALIDATING URL
  function ValidateUrl(url){
    try{
      new URL(url)
      return true
    }
    catch(err){
      return false
    }
  }
App.post('/api/GettingUrl',async (req,res) => {
    let {OriginalUrl,CustomCode}=req.body
    try{
        if(!ValidateUrl(OriginalUrl)){
            return res.status(404).json({
                success:false,
                message:"Invalid Url"
            })
        }
        if(!/^[A-Za-z0-9]{6,8}$/.test(CustomCode)){
            return res.status(400).json({
                success:false,
                message:"Code Must Be 6-8 Characters"
            })
        }
        let ExisitingCode=await Model.findOne({CustomCode})
        if(ExisitingCode){
            return res.status(409).json({
                success:false,
                message:"Code Already Exists"
            })
        }
        await Model.create({OriginalUrl,CustomCode})
        res.status(200).json({
            success:true,
            message:"Url Shorted"
        })
    }
    catch(err){
        res.status(404).json({
            success:false,
            message:`ErrorName:${err.name} ErrorMessage:${err.message}`
        })
    }
})

App.get('/api/GetLinks',async (req,res) => {
    let AllLinks=await Model.find()
    res.status(200).json({
        success:true,
        data:AllLinks
    })
})

App.get('/api/Stats/:Code', async (req, res) => {
  let code = req.params.Code;

  let link = await Model.findOne({ CustomCode: code });

  if (!link) {
    return res.status(404).json({
      success: false,
      message: "Code Not Found"
    });
  }

  res.json({
    success: true,
    data: link
  });
});


App.get('/:code', async (req, res) => {
  let code = req.params.code;

  let link = await Model.findOne({ CustomCode: code });

//   if (!link) return res.status(404).send("Invalid Short Link");

//   link.Clicks = (link.Clicks || 0) + 1;
//   link.LastClicked = new Date();
//   await link.save();

  res.redirect(link.OriginalUrl);
});



App.listen(process.env.PORT||8000,()=>{
    console.log("Server Running Successfully");
})