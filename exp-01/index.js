const EventEmitter = require('events');

class MyEmitter extends EventEmitter {}
const emitter = new MyEmitter();

emitter.on('greet', (name) => {
  console.log(`Hello, ${name}! (greet event triggered)`);
});

emitter.on('click', (buttonName) => {
  console.log(`Button clicked: ${buttonName} (DOM-like event)`);
});

emitter.on('exit', () => {
  console.log('Exiting application... (exit event triggered)');
});

console.log('1. Script Start (Synchronous)');

emitter.emit('greet', 'Student');
emitter.emit('click', 'Submit');

setTimeout(() => {
  console.log('5. setTimeout callback executed');
  emitter.emit('exit');
}, 0);

setImmediate(() => {
  console.log('4. setImmediate callback executed');
});

process.nextTick(() => {
  console.log('3. process.nextTick callback executed');
});

console.log('2. Script End (Synchronous)');