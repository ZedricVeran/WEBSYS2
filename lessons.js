const express = require('express');
const app = express();

app.use(express.json());

const users = require('./data');


app.get("/" , (req,res) =>{
    res.send('Hello');
})

app.get('/students', (req,res) =>{

})

app.get('/student/:id')

app.post('/student')


//Getting all users
app.get('/users', (req,res) =>{
    let result = users;

    res.send(users)
})

//Getting a specific student details
app.get('/users/:id', (req,res)=>{
    const result = users.filter((user) => user.id == req.params.id)
    res.send(result)
})

//Getting a student with a specific course
app.get('/users/course/:course', (req,res) =>{
    const course = users.filter((user) => user.course == req.params.course)
    res.send(course)
})

//Getting a student yearLevel
app.get('/users/yearlevel/:year', (req,res) =>{
    const year = users.filter((user) => user.yearLevel == req.params.year)
    res.send(year)
})

//Getting a student Particular Year
app.get('/users/yearadmitted/:year', (req,res) =>{
    const year = users.filter((user) => user.admissionYear == req.params.year)
    res.send(year)
})


//Getting a student Particular Year Range
app.get('/users/admittedyear/range', (req,res) =>{
    const year = users.filter((user) => user.admissionYear >= req.query.yearFrom && user.admissionYear <= req.query.yearEnd)
    res.send(year)
})

//Gettg age
app.get('/users/age/:age', (req,res) =>{
    const year = users.filter((user) => {
        const birthDay = new Date(user.birthdate)
        const now = new Date()
        const msDiff = now - birthDay

    })
    res.send(year)
})

//Getting a student Age
// app.get('/users/age/:age', (req,res) =>{
//     let today = new Date() 
//     let year = today.getFullYear()
//     const birthYear = req.params.age - year
//     const year = users.filter((user) => user.yearLevel)
//     res.send(year)
// })




// LESSON 1: INTRODUCTION


app.post('/users', (req, res ) =>{
    
    users.push(req.body);


    res.send('success');
})

app.get('/users/:username', (req,res) =>{
    res.send(`Hello! ${req.params.username}, your hair color is ${req.query.color}`)
})

app.get('/users/:username', (req,res) =>{
    res.send(`Hello all ${req.params.username}`)
})


app.get('/users/:username/profile', (req,res) =>{
    res.send(`Showing the profile of ${req.params.username}`)
})


// LESSON 2: Routes and controllers and services














// LESSON 3: Sequalize: ORM for NodeJS
// Data persistence
// ORM is a design pattern, a package of NODE.js






// app.listen(3000, ()=>{
//     console.log("server has started on http://localhost:3000");
// })  







