const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

const ARCHIVO_DATOS = path.join(__dirname, "data", "inscripciones.json");
const CARPETA_FRONTEND = path.join(__dirname, "../frontend");

app.use(cors());
app.use(express.json());

app.use(express.static(CARPETA_FRONTEND));
console.log("Carpeta frontend:", CARPETA_FRONTEND);
console.log("Existe index.html:", fs.existsSync(path.join(CARPETA_FRONTEND, "index.html")));

app.get("/registros", (req, res) => {
    const registros = JSON.parse(
        fs.readFileSync(ARCHIVO_DATOS, "utf8")
    );

    res.json(registros);
});

app.post("/registros", (req, res) => {
    const { nombre, email, cedula, curso, fecha, modalidad } = req.body;

    if (!nombre || !email || !cedula || !curso || !fecha || !modalidad) {
        return res.status(400).json({
            mensaje: "Todos los campos son obligatorios."
        });
    }

    if (!/^[0-9]{10}$/.test(cedula)) {
        return res.status(400).json({
            mensaje: "La cédula debe tener exactamente 10 dígitos."
        });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return res.status(400).json({
            mensaje: "El correo electrónico no es válido."
        });
    }

    if (!["Presencial", "Virtual"].includes(modalidad)) {
        return res.status(400).json({
            mensaje: "Selecciona una modalidad válida."
        });
    }

    if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha)) {
        return res.status(400).json({
            mensaje: "La fecha no es válida."
        });
    }

    const registros = JSON.parse(
        fs.readFileSync(ARCHIVO_DATOS, "utf8")
    );

    const nuevoRegistro = {
        id: registros.length + 1,
        nombre: nombre.trim(),
        email: email.trim(),
        cedula,
        curso: curso.trim(),
        fecha,
        modalidad
    };

    registros.push(nuevoRegistro);

    fs.writeFileSync(
        ARCHIVO_DATOS,
        JSON.stringify(registros, null, 2)
    );

    res.status(201).json(nuevoRegistro);
});

app.listen(PORT, () => {
    console.log(`Servidor funcionando en http://localhost:${PORT}`);
});