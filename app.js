const { crearArchivo } = require('./helpers/multiplicar')
const argv = require('yargs')
              .option('b', {
                alias: 'base',
                type: 'number'

                }
              )
              .argv;


console.clear();

const base = 3;

crearArchivo( base )
  .then( nombreArchivo => console.log(nombreArchivo, 'creado'))
  .catch( err => console.log( err ));