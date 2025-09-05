const orders = require('./orders');

function getAllOrders(req,res){
    let result = orders
    
    // getting status
    if (req.query.status){
        result = result.filter((order) => order.status == req.query.status)
    }

    // getting totalAmount
    if (req.query.amountFrom && req.query.amountTo){
        result = result.filter((order) => order.totalAmount >= req.query.amountFrom && order.totalAmount <= req.query.amountTo)
    }
    
    
    res.send(result)
    }

function getAllOrdersId(req,res){
}


module.exports = {
    getAllOrders,
    
}