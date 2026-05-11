const dotenv = require('dotenv');
dotenv.config();

const express = require('express');
const app = express();
const port = 3000;
const mongoose = require('mongoose');
const User = require('./models/user');
const order = require('./models/order');
const Product = require('./models/product');
const cors = require('cors');
const router = require('./router/router');
const reviewRouter = require('./router/review');
const cartRouter = require('./router/cart');
const orderRoutes = require("./router/order");
const RazorpayRouter = require("./router/Rozapay");
const addressRouter = require("./router/address");


const passport = require('passport');
const session = require('express-session');

app.use(session({
  secret: 'hello',
  resave: false,
  saveUninitialized: false,
}));

app.use(passport.initialize());
app.use(passport.session());

passport.use(User.createStrategy());

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());




app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true,
}));


app.use('/api', router);


main().catch(err => console.log(err));

// MongoDB connection
async function main() {
  try {
     await mongoose.connect('mongodb://127.0.0.1:27017/rent');
    
    console.log("Connected to MongoDB");
  } catch (err) {
    console.error("MongoDB connection error:", err);
    process.exit(1);
  }
}

// Routes
app.use('/api', reviewRouter);
app.use('/api', cartRouter);
app.use("/api/order", orderRoutes);
app.use("/api/razorpay", RazorpayRouter);
app.use("/api", addressRouter);


//registration for user and admin
app.post('/register', async (req, res) => {
  const { username, password, role, name } = req.body;

  try {
    const user = new User({ username, role, name });
    await User.register(user, password);   // passport-local-mongoose method

    res.status(201).json({ message: 'User registered successfully' });

  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Route to get Razorpay key
app.get('/getkey', (req, res) => {
  res.status(200).json({ key: process.env.RAZORPAY_KEY_ID })
})

// Login route
app.post("/login",
  passport.authenticate("local"),
  (req, res) => {
    res.json({
      message: "Logged in successfully",
      user: {
        _id: req.user._id,
        username: req.user.username,
        role: req.user.role,
      },
    });
  }
);

// Logout route
app.post("/logout", (req, res) => {
  req.logout((err) => {
    if (err) {
      return res.status(500).json({ message: "Logout failed" });
    }

    req.session.destroy(() => {
      res.clearCookie("connect.sid");
      res.json({ message: "Logged out successfully" });
    });
  });
});

// Search Route
app.get("/search", async (req, res) => {
  try {
    const query = req.query.q;

    if (!query) {
      return res.json([]);
    }

    const products = await Product.find({
      name: { $regex: query, $options: "i" } // case-insensitive search
    });

    res.json(products);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server Error" });
  }
});


app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});

