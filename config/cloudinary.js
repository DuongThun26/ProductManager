const cloudinary = require('cloudinary').v2;

const connect = () => {
    cloudinary.config({
        cloud_name: 'duogthun2004',
        api_key: process.env.API_KEY,
        api_secret: process.env.API_SECRET
    });
};
module.exports = {
    connect
};