// Simple server.js compatible with FCC boilerplate
var bGround = require('fcc-express-bground');
var app = require('./myApp');
var express = require('express');
var path = require('path');

var port = process.env.PORT || 3000;

bGround.log('Node is running');

app.listen(port, function() {
  console.log('Listening on port ' + port);
});
