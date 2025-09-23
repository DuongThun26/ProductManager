const express = require("express");
const multer  = require('multer');
const upload = multer();
const router = express.Router();
const productController = require("../../controllers/admin/product.controller");
const uploadImg = require("../../middleware/admin/product/upload-image");


router.get("/", productController.product);

router.patch("/change-status/:status/:id", productController.changeStatus);

router.patch("/change-multi", productController.changeMultiStatus);

router.delete("/delete/:id", productController.deleteSoftItem);

router.get("/create", productController.create);

router.post("/create", upload.single('thumbnail'), uploadImg.uploadImage, productController.createProduct);

router.get("/edit/:slug", productController.edit);

router.patch("/edit/:slug", upload.single('thumbnail'), uploadImg.uploadImage, productController.editProduct);

router.get("/detail/:slug", upload.single('thumbnail'), productController.detail);

module.exports = router;