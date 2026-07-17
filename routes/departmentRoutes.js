const express = require("express");
const router = express.Router();

const {
    getDepartments,
    createDepartment,
    updateDepartment
} = require("../controllers/departmentController");


router.get("/", getDepartments);

router.post("/", createDepartment);

router.put("/:id", updateDepartment);


module.exports = router;