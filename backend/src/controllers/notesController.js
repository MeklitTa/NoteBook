import Note from "../models/noteModule.js";

export const getNotes = async (req, res) => {
  try {
    const notesList = await Note.find().sort({ createdAt: -1 });
    res.status(200).json(notesList);
  } catch (error) {
    res.status(500).json({ message: "internal server error" });
    console.log(error.message);
  }
};

export const getNoteById = async (req, res) => {
  try {
    const singleNote = await Note.findById(req.params.id);
    if (!singleNote) {
      return res.status(404).json({ message: "note note found " });
    }
    res.status(200).json(singleNote);
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ message: "internal server error" });
  }
};

export const postNotes = async (req, res) => {
  try {
    const { title, describtion } = req.body;
    const newNotes = new Note({ title, describtion });
    const savedNotes = await newNotes.save();
    res.status(201).json(savedNotes);
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const putNotes = async (req, res) => {
  try {
    const { title, describtion } = req.body;
    const updatedNotes = await Note.findByIdAndUpdate(
      req.params.id,
      {
        title,
        describtion,
      },
      { new: true } //   this is use inorder to update the files asap
    );
    if (!updatedNotes) {
      return res.status(404).json({ message: "note not found" });
    }
    res.status(200).json(updatedNotes);
  } catch (error) {
    console.log(message.error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const deleteNotes = async (req, res) => {
  try {
    const deletedNotes = await Note.findByIdAndDelete(req.params.id);
    if (!deletedNotes) {
      return res.status(404).json({ message: "note is not found" });
    }
    res.status(200).json(deletedNotes);
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ message: "internal server error" });
  }
};
