//Session.js
import mongoose from "mongoose";
 
const SessionSchema = new mongoose.Schema({
 
user_id: mongoose.Schema.Types.ObjectId, 
title: String, 
tags: [String], 
json_file_url: String, 
status: {
    type: String, 
    enum: ["draft", "published"],  
    default: "draft",
   },
  },
   { 
     timestamps: {createdAt: 'created_at',   updatedAt: 'updated_at'},
   }
   );

 export const Session = mongoose.model('Session', SessionSchema);