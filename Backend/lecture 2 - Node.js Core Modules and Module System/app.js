const fs = require("fs"); //common js module tarika to load the module
const fsp = require("fs/promises"); //only for the promise based method
const path = require("node:path")
const os = require("node:os")
// console.log("1");

//-------------------synchnous modlue ----------------------//
// fs.writeFileSync("hello.txt" , "Hii , i am Aditya ") // this is the synchornus way to crete a file
// console.log("data write ho gya h");

//--------------------------callback module ------------------------//
// fs.writeFile("hello.txt", "This is Callback-Based Asynchronus method", (err) => {
//     if (err) {
//         console.log("error aa gya ");
//     }
//     console.log("data write ho gya h ");

// },);

// ------------------------Promise based Asynchrnous-------------------------//

// async function writefile(data) {
//     try {
//         const data = await fsp.writeFile("hello.txt" , "file updated by promise based module ")
//     } catch (error) {

//     }
// }

// async function readFile(data) {
//     try {
//         const data = await fsp.readFile("hello.txt" , "utf8")
//         console.log(data);
//     } catch (error) {
//         console.log(error);
//     }
// }
// writefile()
// readFile()
// console.log("2");

// let student = {
//   name: "Aditya",
//   class: "btech",
//   Age: "19",
// };
// async function writeJson() {
//   try {
//     await fsp.writeFile("student.json", JSON.stringify(student , null , 1));
//   } catch (error) {
//     console.log(error);
//   }
// }

// async function readFile() {

//     try {
//       let data = await fsp.readFile("student.json" , "utf8"  );
//         console.log(JSON.parse(data));
//     } catch (error) {
//         console.log(error.message);
//     }

// }

// async function append() {
//   try {
//     await fsp.appendFile("hello.txt", "hello my name is aditya \n");
//   } catch (error) {
//     console.log(error);
//   }
// }
// // writeJson()
// // readFile()
// append()

// async function deleteFile() {

//     try {
//       let data = await fsp.unlink("student.json" , "utf8"  );
//         console.log(JSON.parse(data));
//     } catch (error) {
//         console.log(error.message);
//     }

// }
// deleteFile()

// async function craeteFolder() {
//   try {
//     await fsp.mkdir("aditya/photos/2026", {
//       recursive: true
//     })
//   } catch (error) {
//     console.log(error.message);
//   }

// }
// craeteFolder()



// async function readFile(data) {
//   try {
//     // const data = await fsp.readdir("aditya/photos")
//     const data = await fsp.readdir(__dirname)
//     console.log(data);
//   } catch (error) {
//     console.log(error);
//   }
// }
// readFile();

// async function deleteFile(data) {
//   try {
//     // const data = await fsp.readdir("aditya/photos")
//     const data = await fsp.rm("hello.txt")
//     // console.log(data);
//   } catch (error) {
//     console.log(error);
//   }
// }
// deleteFile();




// console.log(__dirname);
// console.log(__filename);


// async function readUsers(params) {
//   try {
//     let data = await fsp.readFile("data/users.json" , 'utf8')
//     console.log(data);
//   } catch (error) {
    
//   }
  
// }

// readUsers()

// // console.log(path.join("data" , "users.json"));
// console.log(path.basename("aditya/photos"));
// console.log(path.extname("data/users.json"));

console.log(os.arch());
console.log(os.availableParallelism());
console.log(os.cpus());
console.log(os.version());
console.log(os.uptime());
console.log(os.totalmem());
console.log(os.freemem());