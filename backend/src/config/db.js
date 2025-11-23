const mongoose = require('mongoose');


function connectDB(){
    mongoose.connect('mongodb://localhost:27017/food-slash')
     .then(()=>{
        console.log('database connected sucessfully');
     }).catch((err)=>{
        console.log('database connection faild' , err);
     })
}

module.exports = connectDB;