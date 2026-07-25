const mongoose = require('mongoose');

const blogSchema = new mongoose.Schema({
    title: String,
    content: String,
    imageUrl: String,
    author: String

}, {
    timestamps: true
})

const blogModel = mongoose.model('blogs', blogSchema)

module.exports = blogModel