const express=require('express');
const noteModel= require("../models/note.model");
const cors=require('cors');


const app = express();
app.use(cors())
app.use(express.json())

app.post('/notes',async(req,res)=>{
    const {title,description} = req.body;

    const note = await noteModel.create({
        title,
        description
    });
    console.log(note);

    res.status(201).json({
        message:"note created successfully",
        note
    })
});

app.get('/notes',async(req,res) => {
    const notes = await noteModel.find();
    res.json(notes);
});

app.delete('/notes/:id',async(req, res) =>{
    try{
        await noteModel.findByIdAndDelete(req.params.id);
        console.log('data delete')
        res.json({
            message:'note deleted succsessfully'
        });
    }catch(err){
        res.status(500).json({
            message: 'Error deleting'
        });
    }
})

app.put('/notes/:id',async(req,res)=>{
    try{
        const updateNote = await noteModel.findByIdAndUpdate(
        req.params.id,    
        req.body,
        {new :true}
        );

        res.json(updateNote);

    }catch (err){
        console.log(err);
        res.status(500).json({
            message:'Error updating note'
        })
    }
});


app.patch('/notes/:id',async (req,res) =>{
    try{
        id=req.params.id
        const updateNote = await noteModel.findByIdAndUpdate(id,req.body,{new: true});
        res.send(updateNote)

    }catch(err){
        res.send(err);
        console.log(err)
    }
})
module.exports = app;
