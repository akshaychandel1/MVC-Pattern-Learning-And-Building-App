const Product = require('../models/productModel')

//Bussiness Logic

const getProducts = async(req,res)=>{
    try {
        const allProducts = await Product.find();
        if (!allProducts || allProducts.length === 0) {
            res.json({
                message:"There is No Product"
            })
        }
         res.status(200).json({
                sucess: true,
                products:allProducts,
            })
        
    } catch (err) {
        res.status(500).json({
            success:false,
            message:"Internal Server Error"
        })
    }
}
module.exports = {getProducts}