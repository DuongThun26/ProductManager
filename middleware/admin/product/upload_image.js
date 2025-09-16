const uploadImage = (req, res, next) => {
    if (!req.file) {
        return res.status(400).json({
            error: 'No file uploaded'
        });
    }

    cloudinary.uploader.upload_stream({
        resource_type: 'auto'
    }, (error, result) => {
        if (error) {
            console.log(error);
            return res.status(500).json({
                error: 'Error uploading to Cloudinary'
            });
        }
        res.json({
            public_id: result.public_id,
            url: result.secure_url
        });
    }).end(req.file.buffer);
    next();
};

module.exports = uploadImage;