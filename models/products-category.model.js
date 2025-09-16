var slug = require('mongoose-slug-updater');
const mongoose = require('mongoose');
mongoose.plugin(slug);

const productsCategorySchema = new mongoose.Schema({
    title: String,
    thumbnail: String,
    status: String,
    parentId: {
        type: String,
        default: ""
    },
    deleted: {
        type: Boolean,
        default: false
    },
    slug: {
        type: String, 
        slug: "title", 
        unique: true 
    },
    position: Number,
    deleteAt: Date
}, {
    timestamps: true
});

module.exports = mongoose.model("productsCategory", productsCategorySchema, "products-category");