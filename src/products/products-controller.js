const products = require('./products');

function getAllProducts(req,res){
    let result = products
    
    //return "electric fan" if you type "fan"
    if (req.query.name){
        result = result.filter((product) => product.name.toLowerCase().includes(req.query.name))
    }

    // getting description
    if (req.query.description){
        result = result.filter((product) => product.description.toLowerCase().includes(req.query.description))
    }

    // getting price range
    if (req.query.priceFrom && req.query.priceTo){
        result = result.filter((product) => product.price >= req.query.priceFrom && product.price <= req.query.priceTo)
    }

    // getting stock range
    if (req.query.stockFrom && req.query.stockTo){
        result = result.filter((product) => product.stock >= req.query.stockFrom && product.stock <= req.query.stockTo)
    }
    
    
    res.send(result)
    }

// function getAllProductsId(req,res){
// }


module.exports = {
    getAllProducts
    
}