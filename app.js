require('dotenv').config();

const express = require('express');
const { engine } = require('express-handlebars');


const app = express();



app.engine('hbs', engine({
    extname: '.hbs',
    defaultLayout: false,
    partialsDir: __dirname + '/views/partials'
}));
app.set('view engine', 'hbs');
app.set('views', __dirname + '/views');




// midelware para servir contenido estatico 
app.use(express.static('public'));

app.get('/', (req, res) => {
    res.render('home', {
        nombre: 'Jhonathan vidal',
        titulo: 'Curso de nodeJs'
    });
});


app.get('/generic', (req, res) => {
    res.render('generic', {
        nombre: 'Jhonathan vidal',
        titulo: 'Curso de nodeJs'
    });
});

app.get('/elements', (req, res) => {
    res.render('elements',{
        nombre: 'Jhonathan vidal',
        titulo: 'Curso de nodeJs'
    });
});


const port = process.env.PORT || 8080;

app.listen(port);