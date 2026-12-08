const notesModel = require("../models/notes.model");

const createNotesController = async (req, res) => {
  try {
    const { title, description } = req.body;

    const newNotes = await notesModel.create({
      title,
      description,
    });

    return res.status(201).json({
      message: "Notes created successfully",
      data: newNotes,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

const getAllNotesController = async (req, res) => {
  try {
    const allNotes = await notesModel.find();

    return res.status(200).json({
      message: "All notes are fetched",
      data: allNotes,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

const getSingleNoteController = async (req, res) => {
  try {
    const noteId = req.params.id;
    const viewSingleNote = await notesModel.findById(noteId);

    return res.status(200).json({
      message: "Single note fatched",
      data: viewSingleNote,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

const deleteNoteController = async (req, res) => {
  try {
    const noteId = req.params.id;
    const deleteNote = await notesModel.findByIdAndDelete(noteId);

    return res.status(201).json({
      message: "Note deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

const putNotesUpdateController = async (req, res) => {
  try {
    const noteId = req.params.id;
    const body = req.body;

    const updatedNotes = await notesModel.findByIdAndUpdate(noteId, body, {
      new: true,
    }); // noteId - Dunamic id ke liye, body - Puri information isme he hain, new:true - Postman main updated karne ke baad output per updated value dikhati hain.

    return res.status(201).json({
      message: "Notes update successfully",
      data: updatedNotes,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

const patchUpdatedSingleNotes = async (req, res) => {
  try {
    const noteId = req.params.id;
    const body = req.body;

    const updateSingleEntity = await notesModel.findByIdAndUpdate(
      noteId,
      body,
      { new: true },
    ); // noteId - Dunamic id ke liye, body - Puri information isme he hain, new:true - Postman main updated karne ke baad output per updated value dikhati hain.
    return res.status(201).json({
      message: "Single entity updated",
      data: updateSingleEntity,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

module.exports = {
  createNotesController,
  getAllNotesController,
  getSingleNoteController,
  deleteNoteController,
  putNotesUpdateController,
  patchUpdatedSingleNotes, 
};
