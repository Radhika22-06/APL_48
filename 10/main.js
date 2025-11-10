
//Importing the 'events' module
var events = require('events');

//Creating an EventEmitter object
var eventEmitter = new events.EventEmitter();

//Creating an event handler
var connectHandler = function connected() {
  console.log('Connection successful.');
  
  //Firing the data_received event
  eventEmitter.emit('data_received');
};


//binding the connection event with the hanlder
eventEmitter.on('connection',connectHandler);

//binding the data_received event with the anonymous function
eventEmitter.on('data_received', function() {
  console.log('Data received successfully.');
});

//firing the connection event
eventEmitter.emit('connection');

console.log('Program ended.');