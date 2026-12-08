const { default: mongoose } = require("mongoose");

const notesSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },

  description: {
    type: String,
    required: true,
    minlength: [10, "Minimum 10 characters are required"],
  },
});

const notesModel = mongoose.model("notes", notesSchema);

module.exports = notesModel;
