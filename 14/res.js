var express = require('express');
var app = express();
app.get('/hello',function(req,res){
    res.send("Hello India!!");
});
app.listen(3001);