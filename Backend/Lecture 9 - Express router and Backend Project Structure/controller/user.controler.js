function getUsrer(req , res) {
    res.json({
        data: {
            name: "aditya",
            email: "aditya@gmail.com",
            age: 19
        }

    })
}

export  {getUsrer}