require('dotenv').config()
const connectDB = require('../src/config/db')
require('../src/config/firebase.config')
const app = require('../src/app')

let isConnected = false

module.exports = async (req, res) => {
  if (!isConnected) {
    await connectDB()
    isConnected = true
  }
  return app(req, res)
}
