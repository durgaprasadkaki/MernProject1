const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const Contact = require("./Contact");

const app = express();

// Connect to the database
connectDB();

app.use(cors());

app.use(express.json());

//Create a new contact
app.post("/api/contacts", async (req, res)=>{
    const { name, phone, email } = req.body;
    const contact =  await Contact.create(req.body);
    res.send({message: "Contact created successfully", contact});
});

//Get all contacts
app.get("/api/contacts", async (req, res)=>{
    const contacts = await Contact.find();
    res.send(contacts); // res.send({message: "Contacts fetched successfully", contacts});
});

//Update a contact
app.put("/api/contacts/:id", async (req, res)=>{
    const contact  = await Contact.findByIdAndUpdate(req.params.id, req.body,
                 {new:true});
                 res.send({message: "Contact updated successfully", contact});
});

//Delete a contact
app.delete("/api/contacts/:id", async (req, res)=>{
    await Contact.findByIdAndDelete(req.params.id);
    res.send({message: "Contact deleted successfully"});
});

app.listen(5000, ()=>{
    console.log("Server is running on port 5000");
});