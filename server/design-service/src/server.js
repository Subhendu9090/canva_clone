const express = require('express');
const mongoose = require('mongoose')
const helmet = require('helmet')
const morgan = require('morgan')
const cors = require('cors')
require('dotenv').config();

const designRoutes=require('./routes/design-routes')

const app = express();

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("Mongo DB Connected successfully"))
  .catch(error => console.error(error))

app.use(cors());
app.use(express.json());
app.use(helmet())  
app.use(express.urlencoded({ extended: true }))
app.use(morgan())
app.use('/api/designs',designRoutes)

const port = process.env.PORT || 5001;
async function StartServer() {
  try {
    app.listen(port,()=>{
      console.log(`DESIGN server started on port ${port}`)
    })
  } catch (error) {
     console.log("Mongo Error",error)
     process.exit(1)
  }
}

StartServer();
