const express = require('express');
const app = express();
app.use(express.json());

const productRoutes= require('./src/products/products-routes')
const customerRoutes= require('./src/customers/customers-routes')
const orderRoutes= require('./src/orders/orders-routes')



app.use('/products', productRoutes)
app.use('/customers', customerRoutes)
app.use('/orders', orderRoutes)















// app.get("/" , (req,res) =>{
//     res.send('Hello');
// })

// app.get('/students', (req,res) =>{

// })

// app.get('/student/:id')

// app.post('/student')






// app.listen(3000, ()=>{
//     console.log("server has started on http://localhost:3000");
// })  







