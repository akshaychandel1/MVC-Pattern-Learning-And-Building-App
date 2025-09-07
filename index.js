const express = require('express')
const connectDB = require('./config/db');
const app = express()
app.use(express.json());
const productRoute = require("./routes/productRoutes")
const port = process.env.PORT

connectDB();

app.get('/', (req, res) => {
  res.send('Hello World!')
})
app.use('/api',productRoute)

app.listen(port, () => {
  console.log(`Product app listening on port ${port}`)
})
