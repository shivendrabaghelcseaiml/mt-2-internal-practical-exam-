const express = require('express');
const app = express();

app.use(express.json());

// Employee array
let employees = [
    { id: 1, name: "Shivendra", department: "IT" },
    { id: 2, name: "Singh", department: "manager" },
    { id: 3, name: "Baghel", department: "HR" }
];

// GET - Display all employees
app.get('/employees', (req, res) => {
    res.json(employees);
});

// POST - Add employee
app.post('/employees', (req, res) => {
    employees.push(req.body);
    res.send("Employee added successfully");
});

// PUT - Update employee
app.put('/employees/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const employee = employees.find(e => e.id === id);

    if (employee) {
        employee.name = req.body.name;
        employee.department = req.body.department;
        res.send("Employee updated successfully");
    } else {
        res.send("Employee not found");
    }
});

// DELETE - Remove employee
app.delete('/employees/:id', (req, res) => {
    const id = parseInt(req.params.id);
    employees = employees.filter(e => e.id !== id);
    res.send("Employee deleted successfully");
});

// Start server
app.listen(9000, () => {
    console.log("Server running on port 9000");
});