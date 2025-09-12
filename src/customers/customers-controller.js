const moment  = require('moment')
const customers = require('./customers');
// const customers = require('./customer')
function getAllCustomers(req,res){
    let result = customers
    // getting gender
    if (req.query.gender){
        result = customers.filter((customer) => customer.gender == req.query.gender )
    }
    
    // getting age
    if (req.query.age){
        result = customers.filter((customer) => moment().diff(customer.birthday, 'years') == req.query.age)

    }

    // getting date range
    if (req.query.createdFrom && req.query.createdTo){
        // result = customers.filter((customer) => customer.createdFrom >= req.query.createdFrom && customer.createdTo <= req.query.createdTo)

        // getting using words
        result = customers.filter((customer) =>{
            const createdAt = moment(customer.createdAt).format('MMMM D YYYY')
            return createdAt >= req.query.createdFrom && createdAt <= req.query.createdTo
        })
    }
    result = Customer.findAll()
    res.send(result)
}

function getAllProductId(req,res){
}


module.exports = {
    getAllCustomers
    
}