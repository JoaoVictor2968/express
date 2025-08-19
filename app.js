const express = require("express");
const mysql = require("mysql2/promise");

const app = express();
const PORT = 3000;


app.use(express.json());

const db = mysql.createPool({
    user: "root",
    host: "localhost",
    database: "usuarios",
    password: "1234",
    port: 3308 
});


app.get("/usuarios", async (req, res) => {
    try {
        let [results] = await db.query(`SELECT * FROM usuarios`);
        res.status(200).send(results);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal Server Error");
    }
});


app.get("/usuarios/:id", async (req, res) => {
    try {
        let { id } = req.params;
        let [results] = await db.query(`SELECT * FROM usuarios WHERE id = ?`, [id]);
        res.status(200).send(results);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal Server Error");
    }
});


app.post("/usuarios", async (req, res) => {
    try {
       
        const { nome, email, senha, telefone } = req.body;

        
        let [result] = await db.query(
            `INSERT INTO usuarios (nome, email, senha, telefone) VALUES (?, ?, ?, ?)`,
            [nome, email, senha, telefone]
        );

        res.status(201).send({
            message: "Usuário criado com sucesso",
            data: {
                id: result.insertId,
                nome,
                email,
                telefone
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal Server Error");
    }
});

app.delete("/usuarios/:id", async (req, res) => {
    try {
        let { id } = req.params
        let [results] = await db.query(`DELETE FROM usuarios WHERE id = ?`, [id])
        res.status(204).send("Usuário deletado com sucesso!")
    } catch (error) {
        res.status(500).send("Internal Server Error")
    }
})

app.listen(PORT, () => {
    console.log(`Aplicação na porta ${PORT}`);
});
