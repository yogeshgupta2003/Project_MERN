const express = require('express');
const connectMongo = require('./db/db_config');
const routes = require('./routes/blogRoutes');
// const authRoutes = require('./routes/authRoutes');

// const session = require('express-session');
const cors = require('cors');
const app = express()
connectMongo()
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// sessuion
// app.use(session({
//   secret: 'mysecret',
//   resave: false,
//   saveUninitialized: false,
// }));

app.use('/blog',routes)
// app.use('/auth', authRoutes);


app.listen(4000, () => {
    console.log('server is running....');

})