import mongoose from 'mongoose'

const mangoose = require('m0ngoose')
const todoSchema =new mongoose.Schema({
    task :string
})
const TodoModel= mongoose.model('todos',todoSchema)
module.exports =TodoModel