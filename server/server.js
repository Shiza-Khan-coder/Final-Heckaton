// require("dotenv").config();

// const express = require("express");
// const cors = require("cors");
// const http = require("http");
// const { Server } = require("socket.io");
// const jwt = require("jsonwebtoken");

// const connectDB = require("./config/db");
// const authRoutes = require("./routes/authRoutes");
// const testRoutes = require("./routes/testRoutes");
// const providerRoutes = require("./routes/providerRoutes");
// const bookingRoutes = require("./routes/bookingRoutes");
// const notificationRoutes = require("./routes/notificationRoutes");

// const app = express();
// const server = http.createServer(app);

// app.use(cors());
// app.use(express.json());

// connectDB();

// app.use("/api/auth", authRoutes);
// app.use("/api/test", testRoutes);
// app.use("/api/providers", providerRoutes);
// app.use("/api/bookings", bookingRoutes);
// app.use("/api/notifications", notificationRoutes);

// app.get("/", (req, res) => {
//   res.json({ message: "Sahulat API is running" });
// });

// const io = new Server(server, {
//   cors: {
//     origin: "*",
//   },
// });

// app.set("io", io);

// io.use((socket, next) => {
//   try {
//     const token = socket.handshake.auth.token;

//     if (!token) {
//       return next(new Error("Authentication required"));
//     }

//     const decoded = jwt.verify(token, process.env.JWT_SECRET);

//     socket.user = decoded;

//     next();
//   } catch (error) {
//     next(new Error("Invalid token"));
//   }
// });

// io.on("connection", (socket) => {
//   console.log("Socket connected:", socket.id, socket.user.role);

//   socket.join(socket.user.id);

//   socket.on("disconnect", () => {
//     console.log("Socket disconnected:", socket.id);
//   });
// });

// const PORT = process.env.PORT || 5000;

// server.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
// });


require("dotenv").config();

const express = require("express");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");
const jwt = require("jsonwebtoken");

const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const testRoutes = require("./routes/testRoutes");
const providerRoutes = require("./routes/providerRoutes");
const bookingRoutes = require("./routes/bookingRoutes");
const notificationRoutes = require("./routes/notificationRoutes");
const transactionRoutes = require("./routes/transactionRoutes");

const app = express();
const server = http.createServer(app);

app.use(
  cors({
    origin: "*",
  })
);

app.use(express.json());

connectDB();

app.use("/api/auth", authRoutes);
app.use("/api/test", testRoutes);
app.use("/api/providers", providerRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/transactions", transactionRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "Sahulat API is running",
  });
});

const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

app.set("io", io);

io.use((socket, next) => {
  try {
    const token = socket.handshake.auth.token;

    if (!token) {
      return next(
        new Error("Authentication required")
      );
    }

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    socket.user = decoded;

    next();
  } catch (error) {
    next(new Error("Invalid token"));
  }
});

io.on("connection", (socket) => {
  console.log(
    "Socket connected:",
    socket.id,
    socket.user.role,
    socket.user.id
  );

  socket.join(socket.user.id.toString());

  socket.on("disconnect", () => {
    console.log(
      "Socket disconnected:",
      socket.id
    );
  });
});

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(
    `Server running on port ${PORT}`
  );
});