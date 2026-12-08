const express = require("express");
const {
  createNotesController,
  getAllNotesController,
  getSingleNoteController,
  deleteNoteController,
  putNotesUpdateController,
  patchUpdatedSingleNotes,
} = require("../controllers/notes.controller");

const router = express.Router();

// post - Create
router.post("/create", createNotesController);

// get - Read all
router.get("/allNotes", getAllNotesController);

// get- Real single  
router.get("/:id", getSingleNoteController);

// delete - delete
router.delete("/:id", deleteNoteController);

// put - update
router.put("/:id", putNotesUpdateController);

// patch - update
router.patch("/:id", patchUpdatedSingleNotes)

module.exports = router;
