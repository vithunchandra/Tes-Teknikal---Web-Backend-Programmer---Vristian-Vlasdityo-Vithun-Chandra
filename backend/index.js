require('dotenv').config()
const express = require('express');
const cors = require('cors');
const connection = require('./src/databases/connection.js');
const app = express();
const port = 3000;

app.use(cors())
app.use(express.urlencoded({extended: true}))
app.use(express.json())

const userRouter = require('./src/routes/user.js')
const merkRouter = require('./src/routes/merek.js')
const productRouter = require('./src/routes/product.js')
const summaryRouter = require('./src/routes/summary.js')

app.use("/user", userRouter)
app.use("/api", merkRouter)
app.use("/api", productRouter)
app.use("/api", summaryRouter)

app.get('/', (req, res) => {
    res.status(200).json("Hello World")
})

const initApp = async () => {
    app.listen(port, async () => {
        console.log(`App listening on port ${port}`)
        try{
            console.log("Connecting database...")
            await connection.authenticate()
            console.log("Synchronizing...")
            await connection.sync()
        }catch(error){
            console.log(error)
            console.log("Failed to connect")
        }
    })
}

initApp()

module.exports = app