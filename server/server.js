import express from 'express';       // Import express for creating the server package.json module change
import cors from 'cors';
import cookieParser from 'cookie-parser';
import 'dotenv/config.js';
import connectDB from './config/mongodb.js';
import authRouter from './routes/authRoutes.js'
import userRouter from './routes/userRouter.js';

const app = express();
const port = process.env.PORT || 4000;
connectDB();

const allowedOrigins = ['http://localhost:5173']

app.use(express.json());
app.use(cookieParser());                // Parse cookies from incoming requests
app.use(cors({origin: allowedOrigins, credentials: true}));     // Enable CORS with credentials to send cookies as response

// API endpoints
app.get('/', (req, res) => {
    res.send('Welcome to the Authentication Server');
})

app.use('/api/auth', authRouter)
app.use('/api/user', userRouter)

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});