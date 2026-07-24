var express = require('express');
var app = express();
 
app.use(express.static('myroute'));
 
app.get('/', function (req, res) {
  res.send('You have successfully created second app!');
})

app.get('/my_profile', function (req, res) {
    res.send('Hello, my name is JOSHUA!');
})
 
var server = app.listen(8081, function () {
  var host = server.address().address
  var port = server.address().port
  console.log("Example app listening at http://%s:%s", host, port)
})