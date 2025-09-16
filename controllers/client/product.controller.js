const Product = require("../../models/Product");
const product = async (req, res) => {
    const productList = await Product.find({});
    productList.forEach((item) => {
        item.price = item.price.toFixed(0);
        item.priceNew = (item.price * (100 - item.discountPercentage) / 100).toFixed(0);
    });
    res.render("client/pages/product/index.pug", {
        pageTitle: "Trang danh sách sản phẩm",
        products: productList
    })
}

module.exports = {
    product
}



