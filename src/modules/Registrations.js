const mongoose = require('mongoose');

const registrationSchema = new mongoose.Schema({
    firstName: String,
    lastName: String,
    age: Number,
    email: String,
    password: String,
    gender: String,
  });
  
  const Registration = mongoose.model('registrations', registrationSchema);
  module.exports = Registration;