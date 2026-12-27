import express from "express";
import crypto from "node:crypto"
import fs from "fs/promises"
const app = express();
let PORT = 5050;

app.use(express.json());

app.get("/", (req, res) => {
    res.send("hii");
});

async function getTodosFromFile() {
    let data;
    try {

        let raw = await fs.readFile("todos.json", "utf8") || []
        data = JSON.parse(raw) || []
        console.log(raw);
    } catch (error) {
        if (error.code === "ENOENT") {
            await fs.writeFile("todos.json", "[]");
        }
        console.log(error);
    }
    return data;

}


// creat todos
app.post("/todos", async (req, res) => {
    const { title, description } = req.body || {};
    // const title = req.body?.title;
    // const description = req.body?.description;
    if (!title?.trim()) {
        return res.status(400).json({
            success: false,
            message: " Title is required",
        });
    }
    if (!description?.trim()) {
        return res.status(400).json({
            success: false,
            message: " description is required",
        });
    }


    let newTodo = {
        id: crypto.randomUUID(),
        title,
        description,
        createdAt: Date.now(),
        isCompleted: false,
    };

    let data = await getTodosFromFile()
    data.push(newTodo);

    await fs.writeFile("todos.json", JSON.stringify(data, null, 2))

    res.status(201).json({
        "success": true,
        "message": " Todo created sucessfully",
        "todo": newTodo
    })

});


//get all todos
app.get("/todos", async (req, res) => {

    let data = await getTodosFromFile()

    res.status(200).json({
        "success": true,
        "message": "Todos fetched Successfully",
        data
    })

    app.get("/todos/:id", async (req, res) => {
        const { id } = req.params;
        const todos = await getTodosFromFile()
        const todo = todos.find((todo) => todo.id === id);

        if (!todo) {
            res.status(404).json({
                Success: false,
                mesaage: "Todo not found",
            })
        }

        res.status(200).json({
            succes: true,
            message: "todo found Successfully",
            data: todo,
        });
    })


    // update the todo

    app.patch("/todos/:id", async (req, res) => {
        const { id } = req.params;
        const { title, description, isCompleted } = req.body || {};
        const todos = await getTodosFromFile()
        const updateTodo = todos.find((todo) => todo.id === id);

        if (!updateTodo) {
            res.status(404).json({
                Success: false,
                mesaage: "Todo not found",
            })
        }

        if (title?.trim()) {
            updateTodo.title = title;
        }
        if (description?.trim()) {
            updateTodo.description = description;
        }
        if (typeof isCompleted === "boolean") {
            updateTodo.isCompleted = isCompleted;
        }

        // todos.map((todo) => {
        //     if (todo.id === id) {
        //         return updateTodo
        //     }
        //     return todo;
        // })
        res.status(200).json({
            suucess: true,
            message: "Todo updated suucessfully ",
            data: updateTodo,
        })

        await fs.writeFile("todos.json", JSON.stringify(todos, null, 2))

    })


    //delete todo
    app.delete("/todos/:id", async (req, res) => {
        const { id } = req.params;
        let todos = await getTodosFromFile()
        const deleteTodo = todos.find((todo) => todo.id === id);

        if (!deleteTodo) {
            res.status(404).json({
                Success: false,
                mesaage: "Todo not found",
            })
        }
      todos =   todos.filter((todo) => {
            if (todo.id !== id) {
                return todo;
            }
        })
        await fs.writeFile("todos.json", JSON.stringify(todos, null, 2))
        res.status(200).json({
            success : true , 
            message : "Todo deletd successfully" 
        })


    })
});

app.listen(PORT, () => {
    console.log("Server is Sarted on ", PORT);
});
