
import "../Styles/Dashboard.css";
import { logout } from "../services/auth";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { addStudent, getStudentsByClass, type Student as ApiStudent } from "../services/students";

// Your UI shape
type Student = {
  rollNumber: number;
  name: string;
  dob: string;
  className: string;
  group: string;
};

 const GROUP_OPTIONS = ["Automobiles",
       "Computer Science",
        "Science", 
        "Commerce"];

export default function Dashboard() {
  const navigate = useNavigate();

  const [students, setStudents] = useState<Student[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [selectedGroup, setSelectedGroup] = useState<string>("ALL");
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    rollNo: 0,
    name: "",
    dob: "",
    class: "11",
    group: "",
  });
  useEffect(() => {
    async function loadStudents() {
      setLoading(true);

      // ✅ Tell TS the API returns ApiStudent[]
      const data: ApiStudent[] = await getStudentsByClass(11);

      // ✅ Map to UI Student (no any)
      setStudents(
        data.map((s: ApiStudent) => ({
          rollNumber: s.rollNo,
          name: s.name,
          dob: s.dob,
          className: `Class ${s.class}`,
          group: s.group,
        }))
      );

      setLoading(false);
    }
    loadStudents();
  }, []);

  // Same groups calc as your original
  const groups = ["ALL", ...new Set(students.map((s) => s.group))];

  // ✅ Type the filter param so TS doesn’t complain
  let filteredStudents = students.filter((student: Student) => {
    const matchesSearch = student.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesGroup =
      selectedGroup === "ALL" || student.group === selectedGroup;

    return matchesSearch && matchesGroup;
  });

  filteredStudents.sort((a, b) =>
    sortOrder === "asc"
      ? a.rollNumber - b.rollNumber
      : b.rollNumber - a.rollNumber
  );

  function handleLogout() {
    logout();
    navigate("/login", { replace: true });
  }

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "rollNo" || name === "class"? Number(value) : value,
    }));
  };

  const handleFormSubmit =  async (e: React.FormEvent) => {
    e.preventDefault();
    console.log("SUBMIT CLICKED", formData);

    try { 
    await addStudent(formData);
    console .log("Student added successfully");

    setFormData({
      rollNo: 0,
      name: "",
      dob: "",
      class: "11",
      group: "",
    });

    const data = await getStudentsByClass(11);
    setStudents(
      data.map((s) => ({
        rollNumber: s.rollNo,
        name: s.name,
        dob: s.dob,
        className: `Class ${s.class}`,
        group: s.group,
      }))
    );

    
    
    console.log("Form submitted:", formData);
    // Reset form
    setFormData({
      rollNo: 0,
      name: "",
      dob: "",
      class: "11",
      group: "",
    });
    setShowModal(false);
  } catch (error) {
    console.error("Error adding student:", error);
  }
  };

  return (
    <div className="dashboard-page">
      <div className="dashboard-card">
        <div className="dashboard-header">

          {showModal && (
            <div className="modal-overlay" onClick={() => setShowModal(false)}>
              <div className="modal" onClick={(e) => e.stopPropagation()}>
                <h2>Add New Student</h2>
                <form onSubmit={handleFormSubmit} className="student-form">
                  <div className="form-group">
                    <label htmlFor="rollNo">Roll No:</label>
                    <input
                      type="number"
                      id="rollNo"
                      name="rollNo"
                      value={formData.rollNo}
                      onChange={handleFormChange}
                      placeholder="Enter roll number"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="name">Name:</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleFormChange}
                      placeholder="Enter student name"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="dob">DOB:</label>
                    <input
                      type="date"
                      id="dob"
                      name="dob"
                      value={formData.dob}
                      onChange={handleFormChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="class">Class:</label>
                    <select
                      id="class"
                      name="class"
                      value={formData.class}
                      onChange={handleFormChange}
                      required
                    >
                      {[...Array(12)].map((_, i) => (
                        <option key={i + 1} value={i + 1}>
                          Class {i + 1}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="group">Group:</label>
                    <select
                      id="group"
                      name="group"
                      value={formData.group}
                      onChange={handleFormChange}
                      required
                    >
                      <option value="">Select Group</option>
                      {GROUP_OPTIONS.map((group) => (
                        <option key={group} value={group}>
                          {group}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-actions">
                    <button type="button" onClick={() => setShowModal(false)} className="btn-cancel">
                      Cancel
                    </button>
                    <button type="submit" className="btn-submit">
                      Add Student
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
          <h1 className="dashboard-title">Dashboard</h1>
          <button onClick={() => setShowModal(true)} className="add-student-btn">
            Add Student
          </button>
        <button className="logout-btn" onClick={handleLogout}>Logout</button>
        </div>

        <input
          type="text"
          className="search-input"
          placeholder="Search student name"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <select
          className="group-select"
          value={selectedGroup}
          onChange={(e) => setSelectedGroup(e.target.value)}
        >
          {groups.map((group) => (
            <option key={group} value={group}>
              {group}
            </option>
          ))}
        </select>

        <button
          className="sort-button"
          onClick={() =>
            setSortOrder(sortOrder === "asc" ? "desc" : "asc")
          }
        >
          Sort {sortOrder === "asc" ? "A‑Z" : "Z‑A"}
        </button>

        <h2 className="section-title">Student List</h2>

        {loading ? (
          <p>Loading…</p>
        ) : (
          <div className="table-wrapper">
            <table className="student-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Roll No</th>
                  <th>DOB</th>
                  <th>Class</th>
                  <th>Group</th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.map((s, index) => (
                  <tr key={s.rollNumber}>
                    <td>{index + 1}</td>
                    <td>{s.name}</td>
                    <td>{s.rollNumber}</td>
                    <td>{new Date(s.dob).toLocaleDateString()}</td>
                    <td>{s.className}</td>
                    <td>{s.group}</td>
                  </tr>
                ))}
                {filteredStudents.length === 0 && (
                  <tr>
                    <td colSpan={6}>No students found</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
