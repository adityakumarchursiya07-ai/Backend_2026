import express, { text } from "express";
import products from "./products.json" with {type: "json"}


// console.log(products);

const app = express();

app.use(express.text())
app.use(express.json())
 
const students = [
    {
        "id": 1,
        "name ": "aditya",
        "age": 20
    },

    {
        "id": 2,
        "name ": "adi",
        "age": 21
    }

]


app.get("/students/:id", (req, res) => {
    // console.log(req.url);
    // console.log(req.params); // it returns a object
    const { id } = req.params;
    const student = students.find((std) => std.id === Number(id))
    if (student) {
        return res.json(student)
    }
    res.status(404).json({ "message": "student not found " })

})
app.get("/", (req, res) => {
    res.send("hii")
})


app.get("/products", (req, res) => {
    // console.log(req.query);
    const { field } = req.query;
    let result = [...products]

    if (field) {
        // res.send("name exists")
    
        if (result) {
            result = result.filter((p) =>
                p.field.toLowerCase().includes(field.toLowerCase()),
            )
            if(result.length){
       return  res.json(result) 
            }
            return res.status(404).json({"message" : "product is not found"} )
        }

    }
res.json(result) 
  
})


app.post("/products", (req , res)=>{
    console.log(req.body);

    const {field , price} = req.body ; 
    let newId = products.length +1 ;

    const newItem = {
        id : newId, 
        field, 
        price
    }
    products.push(newItem);

    res.status(201).json({
        data: newItem , 
        message : "Successfully created"
    })
})



app.listen(5050, () => {
    console.log("server is started on port : ", 5050);
})