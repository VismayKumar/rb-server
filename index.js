// import json server
const jsonServer = require('json-server')
// create a server for resume builder server
const rBServer = jsonServer.create()
// create a path for json file
const router = jsonServer.router('db.json')
// middleware
const middleware = jsonServer.defaults()

//server port number
const PORT = 4000


//Use middleware, router and port

rBServer.use(middleware)  // Middleware should be used before the data is send to router(database) so that it is parsed before hand.
rBServer.use(router)

rBServer.listen(PORT,() => {
    console.log(`rbServer started running at PORT: ${PORT}`);
})