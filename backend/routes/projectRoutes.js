const express = require("express");

//import controller functions
const {
  createProject,
  getProjects,
  getProject,
  updateProject,
  deleteProject,
} = require("../controllers/projectController");

const router = express.Router();

//GET all projects
router.get("/", getProjects);

//POST a new Project - FOR ADMIN
router.post("/", createProject);

//GET a single Project
router.get("/:id", getProject);

//DELETE a Project - FOR ADMIN
router.delete("/:id", deleteProject);

//UPDATE a single Project - FOR ADMIN
router.patch("/:id", updateProject);

module.exports = router;
