const db = require("../config/db");

// Get all departments
exports.getDepartments = async (req, res) => {
    try {
        const departments = await db("departments");
        res.json(departments);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// Create department
exports.createDepartment = async (req, res) => {
    try {
        const { name, description } = req.body;

        const department = await db("departments")
            .insert({
                name,
                description
            })
            .returning("*");

        res.status(201).json(department);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
// Update department
exports.updateDepartment = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, description } = req.body;

        const updatedDepartment = await db("departments")
            .where({ id })
            .update({
                name,
                description
            })
            .returning("*");

        res.json(updatedDepartment);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};