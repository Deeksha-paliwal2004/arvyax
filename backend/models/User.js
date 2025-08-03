//User.js
import mongoose from "mongoose";
import validator from 'validator';
import bcrypt from 'bcrypt';

const UserSchema = new mongoose.Schema({
 
email: {
    type: String,
    required: true,
    trim: true,
    unique: true,
    validate: {
      validator: function (value) {
        return validator.isEmail(value);  
      },
      message: 'Invalid email address'
    }
  },

  
password_hash:{
    type: String,
    required: true,
    minlength: 6 
}, 
createdAt: {
    type: Date,
    default: Date.now,  
    immutable: true,  
  }
});

UserSchema.pre("save", async function (next) {
  if (!this.isModified("password_hash")) return next(); // Only hash if changed
  const salt = await bcrypt.genSalt(10);
  this.password_hash = await bcrypt.hash(this.password_hash, salt);
  next();
});
 
UserSchema.methods.comparePassword = function (enteredPassword) {
  return bcrypt.compare(enteredPassword, this.password_hash);
};

 export const User = mongoose.model('User', UserSchema);