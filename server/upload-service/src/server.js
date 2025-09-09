const express = require('express');
const mongoose = require('mongoose')
const helmet = require('helmet')
const cors = require('cors')
require('dotenv').config();
const mediaRoutes = require("./routes/upload-route")

const app = express();

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("Mongo DB Connected successfully"))
  .catch(error => console.error(error))

app.use(cors());
app.use(express.json());
app.use(helmet())
app.use(express.urlencoded({ extended: true }))

app.use("/api/media", mediaRoutes)
const port = process.env.PORT || 5002;

async function StartServer() {
  try {
    app.listen(port, () => {
      console.log(`UPLOAD server started on port ${port}`)
    })
  } catch (error) {
    console.log("Mongo Error", error)
    process.exit(1)
  }
}

StartServer();
