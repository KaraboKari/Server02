import path from 'path'
import type {Request , Response} from 'express'
import {logger} from './middleware/logEvents.middleware.js'
import { errorLogger } from './middleware/ErrorHander.middleware.js'
import express from 'express'
import cors  from 'cors'
import Subrouter from './routers/subdir.js'
import router from './routers/root.js'
import ninjaRoutes from './routers/api/ninja.js'

const __dirname = import.meta.dirname
const app = express()
const PORT = process.env.PORT||3500

const allowedOrigins = [
    'http://localhost:3000', // Your React/Vue dev server
    'http://127.0.0.1:5500', // Live Server extension
    'https://www.yourninjasite.com',
    'https://localhost:3500',
    'http://192.168.1.254:3500',
    'https://shufflingly-unalarmed-martine.ngrok-free.dev'
]
const corsOptions: cors.CorsOptions = {
    origin: (origin,callback) =>{
        // If the origin is in our list, or it's a tool like Postman (!origin)
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true); // Permitted!
        } else {
            callback(new Error('Not allowed by CORS - Genjutsu detected!'));
        }
    },
    optionsSuccessStatus:200
}

//Security & Logs (First contact)
app.use(logger)
app.use(cors(corsOptions))

//Translators (Prep the data)
app.use(express.json())
app.use(express.urlencoded({extended:false}))

//Vending Machine (Serve css/images)
app.use(express.static(path.join (__dirname,'public')))

app.use('/subdir' , router)
app.use('/subdir',Subrouter)
app.use('/api/ninjas' , ninjaRoutes)


app.use((req, res) => {
    res.status(404).sendFile('public/views/404.html', { root: __dirname });
});

app.use(errorLogger)

app.listen(PORT ,()=>console.log("The running port " + PORT))
