const express = require('express');
const app = express();
const cors = require('cors');
const estuadiantesRoutes = require('./routes/estudiantesRoutes.js');
const profesoresRoutes = require('./routes/profesoresRoutes.js');
const cursosRoutes = require('./routes/cursosRoutes.js');

app.use(express.json());
app.use(cors());

app.get('/', (req, res) => {
  res.send('Hola mundo');
});

app.use('/estudiantes',estuadiantesRoutes);
app.use('/profesores',profesoresRoutes);
app.use('/cursos',cursosRoutes);

const PUERTO = 6500;

app.listen(PUERTO, () => {
    console.log('Servidor activo...');
});