// import json-server
const JSONServer = require('json-server')

// create server for running json-file
const backend = JSONServer.create()

// import 'db.json'
const router =JSONServer.router("db.json")

// create middleware
const middleware = JSONServer.defaults()

// define port run the app
const PORT = 3000 || process.env.PORT


// use middleware json server
backend.use(middleware)

// define routes for client request
backend.use(router)

// run server for client
backend.listen(PORT,()=>{
    console.log(`backend started at port:${PORT}and waiting for client request!!!`);
    
})


