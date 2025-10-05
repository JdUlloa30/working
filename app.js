require("dotenv").config();
require("express-async-errors");

// Extra security packages
const helmet = require("helmet");
const cors = require("cors");
const xss = require("xss-clean");
const rateLimit = require("express-rate-limit");

const express = require("express");
const app = express();

//File upload
const fileUpload = require("express-fileupload");

//Cloudinary
const cloudinary = require("cloudinary").v2;
cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.CLOUD_API_KEY,
  api_secret: process.env.CLOUD_API_SECRET,
});

//connect to db
const connectDB = require("./db/connect");

// Middlewares
const authenticateUser = require("./middleware/authenticationUser");
const authenticateAdmin = require("./middleware/authenticationAdmin");

// routes
const userPublic = require("./routes/userPublic");
const usersAdmin = require("./routes/usersAdmin");
const rutinaUser = require("./routes/rutinaUser");
const rutinaAdmin = require("./routes/rutinaAdmin");
const progresoPesosUser = require("./routes/progresoPesosUser");
const notificacionAdmin = require("./routes/notificacionAdmin");
const notificacionUser = require("./routes/notificacionUser");
const ejercicioAdmin = require("./routes/ejercicioAdmin");
const ejercicioUser = require("./routes/ejercicioUser");
const alimentoAdmin = require("./routes/alimentoAdmin");
const dietaAdmin = require("./routes/dietaAdmin");
const dietaUser = require("./routes/dietaUser");
const citaUser = require("./routes/citaUser");
const citaAdmin = require("./routes/citaAdmin");
const membresiaAdmin = require("./routes/membresiaAdmin");

// error handler
const notFoundMiddleware = require("./middleware/not-found");
const errorHandlerMiddleware = require("./middleware/error-handler");

app.set("trust proxy", 1);
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    standarHeaders: true,
    legacyHeaders: true,
  })
);
app.use(express.json());
app.use(fileUpload({ useTempFiles: true }));
app.use(helmet());
app.use(cors());
app.use(xss());

app.get("/", (req, res) => {
  res.status(200).send("JOSUEFIT7 API");
});

// routes
app.use("/api/v1/auth", userPublic);
app.use("/api/v1/usuarios", authenticateAdmin, usersAdmin);
app.use("/api/v1/membresia", authenticateAdmin, membresiaAdmin);
app.use("/api/v1/rutina", authenticateUser, rutinaUser);
app.use("/api/v1/rutina", authenticateAdmin, rutinaAdmin);
app.use("/api/v1/progreso", authenticateUser, progresoPesosUser);
app.use("/api/v1/cita", authenticateUser, citaUser);
app.use("/api/v1/notificacion", authenticateUser, notificacionUser);
app.use("/api/v1/ejercicio", authenticateUser, ejercicioUser);
app.use("/api/v1/alimento", authenticateAdmin, alimentoAdmin);
app.use("/api/v1/dieta", authenticateUser, dietaUser);
app.use("/api/v1/notificacion", authenticateAdmin, notificacionAdmin);
app.use("/api/v1/ejercicio", authenticateAdmin, ejercicioAdmin);
app.use("/api/v1/dieta", authenticateAdmin, dietaAdmin);
app.use("/api/v1/cita", authenticateAdmin, citaAdmin);


app.use(notFoundMiddleware);
app.use(errorHandlerMiddleware);

const port = process.env.PORT || 3000;

const start = async () => {
  try {
    await connectDB(process.env.MONGO_URI);
    app.listen(port, () => console.log(`Server is listening on port ${port}...`));
  } catch (error) {
    console.log(error);
  }
};

start();
