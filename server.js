const express = require('express');
const bodyParser = require('body-parser');
const db = require('./db'); // Importamos la conexión
const app = express();
const PORT = 3001;

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Base de datos simulada (In-Memory)
let menu = [
    { id: 1, nombre: "Pizza Hawaiana", precio: 12.50 },
    { id: 2, nombre: "Hamburgesa Monster", precio: 10.00 },
    { id: 3, nombre: "Salchipapa", precio: 8.50 }
];

let pedidos = [];

// Servir archivos estáticos desde la carpeta 'public'
app.use(express.static('public'));

// --- ENDPOINTS ---

// 1. Obtener Menú
app.get('/api/menu', (req, res) => {
    res.status(200).json(menu);
});

// 2. Crear Pedido (Simulación de Formulario Web o JSON)
app.post('/api/pedidos', (req, res) => {
    const { cliente, items, total } = req.body;

    if (!cliente || !items) {
        return res.status(400).json({ error: "Datos incompletos" });
    }

    const nuevoPedido = {
        id: pedidos.length + 1,
        cliente,
        items,
        total: total || 0,
        estado: "Preparando",
        fecha: new Date().toISOString()
    };

    pedidos.push(nuevoPedido);
    res.status(201).json({
        mensaje: "Pedido recibido con éxito",
        pedido: nuevoPedido
    });
});
// 4. Actualizar pedido completo (PUT)
app.put('/api/pedidos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = pedidos.findIndex(p => p.id === id);
    if (index === -1) return res.status(404).json({ error: "Pedido no encontrado" });

    pedidos[index] = { ...pedidos[index], ...req.body, id }; // Mantiene el ID original
    res.json({ mensaje: "Pedido actualizado", pedido: pedidos[index] });
});

// 5. Actualizar solo el estado (PATCH)
app.patch('/api/pedidos/:id/estado', (req, res) => {
    const pedido = pedidos.find(p => p.id === parseInt(req.params.id));
    if (!pedido) return res.status(404).json({ error: "Pedido no encontrado" });

    if (req.body.estado) {
        pedido.estado = req.body.estado;
        res.json({ mensaje: "Estado actualizado", pedido });
    } else {
        res.status(400).json({ error: "Estado no proporcionado" });
    }
});

// 6. Eliminar un pedido (DELETE)
app.delete('/api/pedidos/:id', (req, res) => {
    const index = pedidos.findIndex(p => p.id === parseInt(req.params.id));
    if (index === -1) return res.status(404).json({ error: "Pedido no encontrado" });

    const pedidoEliminado = pedidos.splice(index, 1);
    res.json({ mensaje: "Pedido eliminado", pedido: pedidoEliminado[0] });
});

// 3. Consultar Pedido por ID
app.get('/api/pedidos/:id', (req, res) => {
    const pedido = pedidos.find(p => p.id === parseInt(req.params.id));
    if (!pedido) return res.status(404).json({ error: "Pedido no encontrado" });
    res.json(pedido);
});

app.listen(PORT, () => {
    console.log(`Servidor de restaurante corriendo en http://localhost:${PORT}`);
});