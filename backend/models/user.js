const mongoose = require('mongoose')
const passportLocalMongoose = require('passport-local-mongoose').default;

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  
  },
  role:{
    enum: [ 'user', 'admin' ],
    type: String,
    default: 'user',
  }
});

userSchema.plugin(passportLocalMongoose);

module.exports = mongoose.model('User', userSchema);