import express from "express";
import cors from "cors";
import csv from "async-csv"
import { promises as fs } from "fs";
// import "csv-parser";

const app = express();
app.use(express.json());
app.use(cors())

let rows;
let allFifty = [];
async function getAllData() {
    const csvString = await fs.readFile('./terrorData.csv', 'utf-8');
    rows = await csv.parse(csvString, { columns: true })
    for (let i = 0; i <= 49; i++) {
        allFifty.push(rows[i])
    }
};

getAllData()

app.get("/get_data", (req, res) => {
    {
        try {
            res.json({ data: allFifty })
        } catch (error) {
            res.send("the problem is in get data in the server: ", error)
        }
    }
})

app.post("/user_answer", async (req, res)=>{
    try {
        await fs.writeFile("score.json")     
    } catch (error){
        res.send("the problem is in post answer in the server: ", error);
    }
})

app.listen(3000, (req, res) => {
    console.log("the server is ready: ");
})





// (async () => {
//     const csvString = await fs.readFile('./terrorData.csv', 'utf-8');
//     const rows = await csv.parse(csvString);
//     console.log(rows);

// })();

// const results = [];
// function readCSV() {
//   return new Promise((resolve, reject) => {
//     fs
//       .createReadStream('./terrorData.csv')
//       .pipe(csv())
//       .on("data", (data) => {
//         results.push(data);
//       })
//       .on("error", (error) => reject(results))
//       .on("end", () => {
//         resolve(results);
//       });
//   });
// }
// const csvFilePath = './terrorData.csv';

// (async () => {
//   const output = await readCSV(csvFilePath);
//   console.log(output)
// })();

// const data = await fs.readFile("./terrorData.csv", "utf-8", (err, data) => {
//     if (err) {
//         console.log(err)
//     } else {
//         return data
//     }
// });

// let rows;

// (async () => {
//         const csvString = await fs.readFile('./terrorData.csv', 'utf-8');
//         rows = await csv.parse(csvString, { columns: true })
//         for(let i = 0; i <= 50; i ++){
//             console.log(rows[i]);
//         }
//         // console.log(rows);
//     })();


// console.log(rows);