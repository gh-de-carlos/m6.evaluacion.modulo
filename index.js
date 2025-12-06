const express = require('express');
const fs = require('fs');
const bodyParser = require('body-parser');
const app = express();
const port = 3000;

app.set('view engine', 'ejs');
app.use(bodyParser.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.render('index');
});

app.get('/productos', (req, res) => {
    fs.readFile('productos.json', 'utf8', (err, data) => {
        if (err) {
            console.error(err);
            res.status(500).send('Error al leer los productos');
            return;
        }
        const productos = data ? JSON.parse(data) : [];
        res.render('productos', { productos });
    });
});

app.get('/productos/agregar', (req, res) => {
    res.render('agregar-producto');
});

app.post('/productos', (req, res) => {
    fs.readFile('productos.json', 'utf8', (err, data) => {
        if (err) {
            console.error(err);
            res.status(500).send('Error al leer los productos');
            return;
        }
        const productos = data ? JSON.parse(data) : [];
        const nuevoProducto = {
            nombre: req.body.nombre,
            descripcion: req.body.descripcion,
            precio: req.body.precio
        };
        productos.push(nuevoProducto);
        fs.writeFile('productos.json', JSON.stringify(productos, null, 2), (err) => {
            if (err) {
                console.error(err);
                res.status(500).send('Error al guardar el producto');
                return;
            }
            res.redirect('/productos');
        });
    });
});

app.use((req, res, next) => {
    res.status(404).send('Página no encontrada');
});

app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send('Algo salió mal!');
});

app.listen(port, () => {
  console.log(`Servidor escuchando en http://localhost:${port}`);
});