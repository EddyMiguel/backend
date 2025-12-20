const express = require("express");
const fs = require("fs");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

const DB = "./data.json";

app.get("/students", (req,res)=>{
  const data = JSON.parse(fs.readFileSync(DB));
  res.json(data);
});

app.post("/students", (req,res)=>{
  const data = JSON.parse(fs.readFileSync(DB));
  data.push(req.body);
  fs.writeFileSync(DB, JSON.stringify(data));
  res.json({msg:"Agregado"});
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, ()=> console.log("API lista en puerto", PORT));

