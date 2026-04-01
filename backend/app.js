import express from "express";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();
import connectDB from "./config/db.js";
import transactions from "./models/transactions.js";

connectDB();


const PORT = process.env.PORT || 3000;

const app = express();

app.use(cors({
 origin: "https://expensetrackerzz.vercel.app", 
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}
  
));
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Expense Tracker API is running... 🚀');
});

app.get("/transactions",async (req, res) => {
  try{
    const allTransactions = await transactions.find().sort({createdAt:-1});
    res.status(200).json(allTransactions);
  }catch(err){
    res.status(500).json({error:err.message});
  }
  });

  app.post("/transactions", async (req,res)=>{
    try{
      console.log(req.body);
      
      const {title,amount,category} = req.body;
      if(!title || !amount || !category){

        return res.status(400).json({error:"Please provide all the required fields"});

      }
      const newTransaction =  await transactions.create({title,amount,category});
      res.status(201).json(newTransaction);
    }catch(err){
      res.status(500).json({error:err.message});
    }
  })

  app.delete("/transactions/:id", async (req,res)=>{
    try{
      const {id} = req.params;
      console.log({id});
      
      const deletedTr = await transactions.findByIdAndDelete(id);
      if(!deletedTr){
        return res.status(404).json({error:"Not Found"});
      }
      res.status(200).json({message:"Transaction Deleted!!!"});
    }catch(err){
      res.status(500).json({error:err.message});
    }
    })

app.listen(PORT,'0.0.0.0', () => {
  console.log(`Server is running on port ${PORT}`);
});
