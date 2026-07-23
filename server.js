require('dotenv').config()                          // must be first
const connectDB = require('./src/config/db')
require('./src/config/firebase.config')             // initialize Firebase Admin SDK
const app = require('./src/app')

connectDB()
.then(() => {
  app.listen(process.env.PORT, () => {
    console.log(`app is listening on port:${process.env.PORT}`)
  })  
})
.catch((err) => console.log("something went wrong", err))