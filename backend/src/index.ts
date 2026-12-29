import express from 'express';
import cors from 'cors';
import { Pool } from 'pg';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';

dotenv.config();

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// 1. Connect to PostgreSQL
const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'fasttrack',
    password: process.env.PGPASSWORD,
    port: 5432,
});

// API for Register.tsx
app.post('/api/register', async (req, res) => {
    try {
        // Log what we received to the terminal (helps debugging)
        console.log("Received registration data:", req.body);

        const { fullName, email, phone, address, password } = req.body;

        // 1. Check if user exists
        const userCheck = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
        if (userCheck.rows.length > 0) {
            return res.status(400).json({ message: 'User already exists' });
        }

        // 2. Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // 3. Insert into DB - PAY ATTENTION HERE
        // We map 'fullName' (from React) to 'full_name' (PostgreSQL column)
        const newUser = await pool.query(
            'INSERT INTO users (full_name, email, phone, address, password_hash) VALUES ($1, $2, $3, $4, $5) RETURNING *',
            [fullName, email, phone, address, hashedPassword]
        );

        res.json({ message: 'Registration successful', user: newUser.rows[0] });
    } catch (err: any) {
        console.error("Database Error:", err.message); // <--- This prints the REAL error in your terminal
        res.status(500).send('Server Error');
    }
});


// 3. API for Login.tsx
app.post('/api/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
        if (user.rows.length === 0) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        const validPassword = await bcrypt.compare(password, user.rows[0].password_hash);
        if (!validPassword) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        res.json({ message: 'Login successful', user: user.rows[0] });
    } catch (err: any) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// 4. API for AdminLogin.tsx
app.post('/api/admin/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        
        // Check admins table
        const admin = await pool.query('SELECT * FROM admins WHERE email = $1', [email]);
        if (admin.rows.length === 0) {
            return res.status(400).json({ message: 'Admin not found' });
        }

        // In production, use bcrypt here too. For this test, we compare directly.
        if (password !== admin.rows[0].password_hash) {
            return res.status(400).json({ message: 'Invalid password' });
        }

        res.json({ message: 'Admin login successful', admin: admin.rows[0] });
    } catch (err: any) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
