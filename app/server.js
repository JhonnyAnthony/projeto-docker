const express = require("express");
const os = require("os");

const app = express();

app.get("/", (req, res) => {
    res.json({
        disciplina: "Sistemas Operacionais",
        aluno: process.env.ALUNO,
        hostname: os.hostname(),
        plataforma: os.platform(),
        arquitetura: os.arch()
    });
});

app.get("/info", (req, res) => {
    res.json({
        pid: process.pid,
        uptime: process.uptime(),
        cpus: os.cpus().length
    });
});
app.get("/aluno", (req, res) => {
    res.json({
        Nome: "Jhonny Anthony de Souza",
        Idade: "23 anos",
        Profissão: "Analista de Engenharia de Dados",
        Curso: "Engenharia de Software",
        Universidade: "Universidade Católica SC"
    });
});

app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000");
});