const contactModel = require("../model/contactModels")
const addContact = async(req,res)=>{
console.log("API hit");

    console.log(req.body)
    const contact = await contactModel.create(req.body)
    if(contact){
        res.json({
            message:"Contact added successfully",
            status:200,
            data:contact
        })
    }
    else{
        res.json({
            message:"Failed to add contact",
            status:400,
        })
    }
}

const getContact = async(req,res)=>{
    const contact = await contactModel.find();
    if(contact){
        res.json({
            message:"Contact fetched successfully",
            status:200,
            data:contact
        })
    }
    else{
        res.json({
            message:"Failed to fetch contact",
            status:400,
        })
    }
}

const deleteContact = async(req,res)=>{
    const {id} = req.params;
    const contact = await contactModel.findByIdAndDelete(id);
    if(contact){
        res.json({
            message:"Contact deleted successfully",
            status:200,
            data:contact
        })
    }
    else{
        res.json({
            message:"Failed to delete contact",
            status:400,
        })
    }
}

const updateContact = async(req,res)=>{
    const {id} = req.params;
    const contact = await contactModel.findByIdAndUpdate(id,req.body);
    if(contact){
        res.json({
            message:"Contact updated successfully",
            status:200,
            data:contact
        })
    }
    else{
        res.json({
            message:"Failed to update contact",
            status:400,
        })
    }
}

module.exports = {
    addContact,
    getContact,
    deleteContact,
    updateContact
}