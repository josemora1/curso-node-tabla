const { crearArchivo } = require('./helpers/multiplicar');
const colors = require('colors');
const argv = require('./config/yargs');


console.clear();

//desde cmd: node app2 --base=5

console.log( argv )
console.log('base yargs:', argv.base);

crearArchivo( argv.base, argv.l, argv.h)
  .then( nombreArchivo => console.log(nombreArchivo.rainbow, 'creado'))
  .catch( err => console.log( err ));