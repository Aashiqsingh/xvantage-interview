const express = require('express');
const route = express.Router();

const contactController = require('../controller/contactController')
route.post('/add',contactController.addContact)
route.get('/get',contactController.getContact)
route.delete('/delete/:id',contactController.deleteContact)
route.put('/update/:id',contactController.updateContact)

module.exports = route;