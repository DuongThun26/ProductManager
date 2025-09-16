const express = require("express");
const multer  = require('multer');
// const multerStorage = require("../../helpers/multer");
// const upload = multer({ storage: multerStorage() });
// Set up Multer for handling file uploads
const storage = multer.memoryStorage();
const upload = multer();
const router = express.Router();
const productController = require("../../controllers/admin/product.controller");
// const upload = require("../../middleware/admin/product/upload_image");

router.get("/", productController.product);

router.patch("/change-status/:status/:id", productController.changeStatus);

router.patch("/change-multi", productController.changeMultiStatus);

router.delete("/delete/:id", productController.deleteSoftItem);

router.get("/create", productController.create);

router.post("/create", upload.single('thumbnail'), productController.createProduct);

router.get("/edit/:slug", productController.edit);

router.patch("/edit/:slug", upload.single('thumbnail'), function (req, res, next) {
    let streamUpload = (req) => {
        return new Promise((resolve, reject) => {
            let stream = cloudinary.uploader.upload_stream(
              (error, result) => {
                if (result) {
                  resolve(result);
                } else {
                  reject(error);
                }
              }
            );

          streamifier.createReadStream(req.file.buffer).pipe(stream);
        });
    };

    async function upload(req) {
        let result = await streamUpload(req);
        console.log(result);
    }

    upload(req);
    next();
    }, productController.editProduct);

router.get("/detail/:slug", upload.single('thumbnail'), productController.detail);

module.exports = router;