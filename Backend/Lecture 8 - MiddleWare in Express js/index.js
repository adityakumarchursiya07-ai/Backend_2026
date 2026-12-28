import express from "express" 

const app = express();
const PORT = 5006

function middelware (req,res,next){
    console.log("middelware executing...");
    const id = Number(req.params.id) ;
    const isOwner = id === 5 ;

    if(isOwner){
            next() // yr apne agle function ko call krta h (like middelware)
    }
    res.status(403).json({
        success : false ,
        mesaage : "unauthorized owner"
    })

}


    app.get("/" , (req,res) =>{
        res.send("hii")
    })

    function updateProfile(req,res){
        res.json({
            success : true , 
            message : "updated suucessfully"
        })
    }

    app.patch("/users/:id",middelware , updateProfile)

app.listen(PORT , ()=>{
    console.log("Server is started on :" , PORT);
})