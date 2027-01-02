 export function getUser(req , res) {
    res.json({
        data: {
            name: "aditya",
            email: "aditya@gmail.com",
            age: 19
        }

    })
}
export function getUsers(req, res) {}

export function createUser(req, res) {
    const {name , email ,age} = req.body ;

    if(!name.trim()){
        return res.status(404).josn({
            success : false ,
            message :"name is required"
        })
    }
    if(!email.trim().includes("@")){
        return res.status(404).josn({
            success : false ,
            message :"invalid email"
        })
    }
    if(!name.trim() >1){
        return res.status(404).josn({
            success : false ,
            message :"name atleast 2 chracter long"
        })
    }
    if(!email.trim()){
        return res.status(404).josn({
            success : false ,
            message :"email is required"
        })
    }
}

export function updateUser(req, res) {}

export function deleteUser(req, res) {}

export function blockUser(req, res) {}
// export  {getUsrer}