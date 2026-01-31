const Student = require('../demo_mongoos/model');

// ADD student
exports.addStudent = async (req, res) => {
  const { name, course } = req.body;

  try {
    const newStudent = new Student({ name, course });
    await newStudent.save();

    res.status(201).json({
      message: "Student added successfully",
      data: newStudent
    });
  } catch (err) {
    res.status(500).json({
      message: "Error in adding the student data",
      error: err.message
    });
  }
};

// GET students  ✅ REQUIRED
exports.getStudents = async (req, res) => {
  try {
    const students = await Student.find();
    res.status(200).json(students);
  } catch (err) {
    res.status(500).json({
      message: "Error fetching student data",
      error: err.message
    });
  }
};
exports.updateStudent = async (req, res) => {
  try {
    const { id } = req.params;

    const updatedStudent = await Student.findByIdAndUpdate(
      id,
      req.body,
      { new: true }
    );

    if (!updatedStudent) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.status(200).json({
      message: "Student updated successfully",
      data: updatedStudent
    });
  } catch (err) {
    res.status(500).json({
      message: "Error updating student data",
      error: err.message
    });
  }
};
