const express = require('express');
const router = express.Router();
const productsCategoryController = require("../../controllers/admin/products-category.controller");

// [GET] admin/products-category
router.get('/', productsCategoryController.index);

// [GET] admin/products-category/create
router.get("/create", productsCategoryController.create);

// [POST] admin/products-category/create
router.post("/create", productsCategoryController.createPost);

module.exports = router;