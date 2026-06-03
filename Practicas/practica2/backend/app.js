const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const categoriasRoutes = require("./routes/categorias");

app.use("/categorias", categoriasRoutes);

app.listen(3001, () => {
    console.log("Servidor corriendo en puerto 3000");
});