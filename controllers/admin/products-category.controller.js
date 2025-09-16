const ProductsCategory = require('../../models/products-category.model');

const index = async (req, res) => {
    const find = {
        deleted: false
    }
    const data = await ProductsCategory.find(find);

    res.render("admin/pages/products-category/index.pug", {
        pageTitle: "Trang danh mục sản phẩm",
        data: data
    });
}

const create = async (req, res) => {
    res.render("admin/pages/products-category/create.pug", {
        pageTitle: "Tạo mới danh mục sản phẩm"
    })
}

const createPost = async (req, res) => {
    if (!req.body.title) {
        return res.render("admin/pages/products-category/create.pug", {
            pageTitle: "Tạo mới danh mục sản phẩm",
            error: "Vui lòng nhập tên danh mục"
        });
    }
    if (req.body.position) {
        req.body.position = parseInt(req.body.position);
    }
    const newData = new ProductsCategory(req.body);
    await newData.save();
}
module.exports = {
    index,
    create,
    createPost
}