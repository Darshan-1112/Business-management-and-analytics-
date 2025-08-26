// import React, { useState } from "react";
// import "bootstrap/dist/css/bootstrap.min.css";

// const EmployeePage = () => {
//   const [employees, setEmployees] = useState([
//     {
//       id: 1,
//       name: "John Doe",
//       employeeId: "EMP001",
//       designation: "Software Engineer",
//       department: "IT",
//       email: "johndoe@example.com",
//       phone: "1234567890",
//       address: "123 Main St, Anytown, USA",
//       jobTitle: "Software Engineer",
//       reportsTo: "Jane Doe",
//       jobDescription: "Develop and maintain software applications",
//     },
//     {
//       id: 2,
//       name: "Jane Doe",
//       employeeId: "EMP002",
//       designation: "Project Manager",
//       department: "Management",
//       email: "janedoe@example.com",
//       phone: "0987654321",
//       address: "456 Elm St, Othertown, USA",
//       jobTitle: "Project Manager",
//       reportsTo: "CEO",
//       jobDescription: "Manage projects and teams",
//     },
//   ]);

//   const [newEmployee, setNewEmployee] = useState({
//     name: "",
//     employeeId: "",
//     designation: "",
//     department: "",
//     email: "",
//     phone: "",
//     address: "",
//     jobTitle: "",
//     reportsTo: "",
//     jobDescription: "",
//   });

//   const [showAddForm, setShowAddForm] = useState(false);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [sortType, setSortType] = useState("name");
//   const [editingEmployee, setEditingEmployee] = useState(null);

//   const [error, setError] = useState("");

//   const handleAddEmployee = () => {
//     if (
//       !newEmployee.name ||
//       !newEmployee.employeeId ||
//       !newEmployee.email ||
//       !newEmployee.phone
//     ) {
//       setError("Please fill in all required fields.");
//       return;
//     }
//     setEmployees([...employees, { ...newEmployee, id: employees.length + 1 }]);
//     setNewEmployee({
//       name: "",
//       employeeId: "",
//       designation: "",
//       department: "",
//       email: "",
//       phone: "",
//       address: "",
//       jobTitle: "",
//       reportsTo: "",
//       jobDescription: "",
//     });
//     setShowAddForm(false);
//     setError("");
//   };

//   const handleDeleteEmployee = (id) => {
//     setEmployees(employees.filter((employee) => employee.id !== id));
//   };

//   const handleSearch = (e) => {
//     setSearchTerm(e.target.value);
//   };

//   const handleSortChange = (e) => {
//     setSortType(e.target.value);
//   };

//   const sortedEmployees = employees
//     .filter(
//       (employee) =>
//         employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//         employee.employeeId.toLowerCase().includes(searchTerm.toLowerCase())
//     )
//     .sort((a, b) => {
//       if (sortType === "name") {
//         return a.name.localeCompare(b.name);
//       } else if (sortType === "designation") {
//         return a.designation.localeCompare(b.designation);
//       } else if (sortType === "department") {
//         return a.department.localeCompare(b.department);
//       }
//       return 0;
//     });

//   return (
//     <div className="container mt-5">
//       <div className="row">
//         <div className="col-md-12 text-center">
//           <h1 className="mb-4">Employee Management System</h1>
//           <button
//             className="btn btn-primary mb-4"
//             onClick={() => setShowAddForm(!showAddForm)}
//           >
//             {showAddForm ? "Close Add Employee" : "Add Employee"}
//           </button>
//         </div>
//       </div>

//       {/* Search and Sort */}
//       <div className="row mb-4">
//         <div className="col-md-6">
//           <input
//             type="text"
//             className="form-control"
//             placeholder="Search by name or employee ID..."
//             value={searchTerm}
//             onChange={handleSearch}
//           />
//         </div>
//         <div className="col-md-6">
//           <select
//             className="form-control"
//             value={sortType}
//             onChange={handleSortChange}
//           >
//             <option value="name">Sort by Name</option>
//             <option value="designation">Sort by Designation</option>
//             <option value="department">Sort by Department</option>
//           </select>
//         </div>
//       </div>

//       {showAddForm && (
//         <div className="row mb-5">
//           <div className="col-md-6 offset-md-3">
//             <div className="card">
//               <div className="card-header">
//                 <h3>Add Employee</h3>
//               </div>
//               <div className="card-body">
//                 <form>
//                   {error && <div className="alert alert-danger">{error}</div>}
//                   <div className="form-group mb-3">
//                     <label>Name</label>
//                     <input
//                       type="text"
//                       className="form-control"
//                       value={newEmployee.name}
//                       onChange={(e) =>
//                         setNewEmployee({ ...newEmployee, name: e.target.value })
//                       }
//                     />
//                   </div>
//                   <div className="form-group mb-3">
//                     <label>Employee ID</label>
//                     <input
//                       type="text"
//                       className="form-control"
//                       value={newEmployee.employeeId}
//                       onChange={(e) =>
//                         setNewEmployee({
//                           ...newEmployee,
//                           employeeId: e.target.value,
//                         })
//                       }
//                     />
//                   </div>
//                   <div className="form-group mb-3">
//                     <label>Designation</label>
//                     <input
//                       type="text"
//                       className="form-control"
//                       value={newEmployee.designation}
//                       onChange={(e) =>
//                         setNewEmployee({
//                           ...newEmployee,
//                           designation: e.target.value,
//                         })
//                       }
//                     />
//                   </div>
//                   <div className="form-group mb-3">
//                     <label>Department</label>
//                     <input
//                       type="text"
//                       className="form-control"
//                       value={newEmployee.department}
//                       onChange={(e) =>
//                         setNewEmployee({
//                           ...newEmployee,
//                           department: e.target.value,
//                         })
//                       }
//                     />
//                   </div>
//                   <div className="form-group mb-3">
//                     <label>Email</label>
//                     <input
//                       type="email"
//                       className="form-control"
//                       value={newEmployee.email}
//                       onChange={(e) =>
//                         setNewEmployee({
//                           ...newEmployee,
//                           email: e.target.value,
//                         })
//                       }
//                     />
//                   </div>
//                   <div className="form-group mb-3">
//                     <label>Phone</label>
//                     <input
//                       type="tel"
//                       className="form-control"
//                       value={newEmployee.phone}
//                       onChange={(e) =>
//                         setNewEmployee({
//                           ...newEmployee,
//                           phone: e.target.value,
//                         })
//                       }
//                     />
//                   </div>
//                   <div className="form-group mb-3">
//                     <label>Address</label>
//                     <input
//                       type="text"
//                       className="form-control"
//                       value={newEmployee.address}
//                       onChange={(e) =>
//                         setNewEmployee({
//                           ...newEmployee,
//                           address: e.target.value,
//                         })
//                       }
//                     />
//                   </div>
//                   <div className="form-group mb-3">
//                     <label>Job Title</label>
//                     <input
//                       type="text"
//                       className="form-control"
//                       value={newEmployee.jobTitle}
//                       onChange={(e) =>
//                         setNewEmployee({
//                           ...newEmployee,
//                           jobTitle: e.target.value,
//                         })
//                       }
//                     />
//                   </div>
//                   <div className="form-group mb-3">
//                     <label>Reports To</label>
//                     <input
//                       type="text"
//                       className="form-control"
//                       value={newEmployee.reportsTo}
//                       onChange={(e) =>
//                         setNewEmployee({
//                           ...newEmployee,
//                           reportsTo: e.target.value,
//                         })
//                       }
//                     />
//                   </div>
//                   <div className="form-group mb-3">
//                     <label>Job Description</label>
//                     <textarea
//                       className="form-control"
//                       value={newEmployee.jobDescription}
//                       onChange={(e) =>
//                         setNewEmployee({
//                           ...newEmployee,
//                           jobDescription: e.target.value,
//                         })
//                       }
//                     />
//                   </div>
//                   <button
//                     type="button"
//                     className="btn btn-success"
//                     onClick={handleAddEmployee}
//                   >
//                     Add Employee
//                   </button>
//                 </form>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       <div className="row">
//         <div className="col-md-12">
//           <h2 className="text-center">Employee List</h2>
//           <table className="table table-bordered table-striped">
//             <thead>
//               <tr>
//                 <th>Name</th>

//                 <th>Employee ID</th>
//                 <th>Designation</th>
//                 <th>Department</th>
//                 <th>Email</th>
//                 <th>Phone</th>
//                 <th>Actions</th>
//               </tr>
//             </thead>
//             <tbody>
//               {sortedEmployees.map((employee) => (
//                 <tr key={employee.id}>
//                   <td>{employee.name}</td>
//                   <td>{employee.employeeId}</td>
//                   <td>{employee.designation}</td>
//                   <td>{employee.department}</td>
//                   <td>{employee.email}</td>
//                   <td>{employee.phone}</td>
//                   <td>
//                     <button className="btn btn-primary mx-2">Edit</button>
//                     <button
//                       className="btn btn-danger"
//                       onClick={() => handleDeleteEmployee(employee.id)}
//                     >
//                       Delete
//                     </button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default EmployeePage;


// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import "bootstrap/dist/css/bootstrap.min.css";

// const EmployeePage = () => {
//   const [employees, setEmployees] = useState([]);
//   const [newEmployee, setNewEmployee] = useState({
//     name: "",
//     employeeId: "",
//     designation: "",
//     department: "",
//     email: "",
//     phone: "",
//     address: "",
//     jobTitle: "",
//     reportsTo: "",
//     jobDescription: "",
//   });
//   const [showAddForm, setShowAddForm] = useState(false);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [sortType, setSortType] = useState("name");
//   const [editingEmployee, setEditingEmployee] = useState(null);
//   const [error, setError] = useState("");

//   // Fetch employees on component mount
//   useEffect(() => {
//     fetchEmployees();
//   }, []);

//   const fetchEmployees = async () => {
//     try {
//       const response = await axios.get("http://127.0.0.1:8000/api/employee/");
//       setEmployees(response.data); // Assuming the data is an array of employees
//     } catch (error) {
//       console.error("Error fetching employees:", error);
//     }
//   };

//   const handleAddEmployee = async () => {
//     if (
//       !newEmployee.name ||
//       !newEmployee.employeeId ||
//       !newEmployee.email ||
//       !newEmployee.phone
//     ) {
//       setError("Please fill in all required fields.");
//       return;
//     }

//     try {
//       const response = await axios.post(
//         "http://127.0.0.1:8000/api/employee/",
//         newEmployee
//       );
//       setEmployees([...employees, response.data]); // Add the new employee from response
//       setNewEmployee({
//         name: "",
//         employeeId: "",
//         designation: "",
//         department: "",
//         email: "",
//         phone: "",
//         address: "",
//         jobTitle: "",
//         reportsTo: "",
//         jobDescription: "",
//       });
//       setShowAddForm(false);
//       setError("");
//     } catch (error) {
//       console.error("Error adding employee:", error);
//       setError("Error adding employee.");
//     }
//   };

//   const handleDeleteEmployee = async (id) => {
//     try {
//       await axios.delete(`http://127.0.0.1:8000/api/employee/${id}/`);
//       setEmployees(employees.filter((employee) => employee.id !== id));
//     } catch (error) {
//       console.error("Error deleting employee:", error);
//     }
//   };

//   const handleSearch = (e) => {
//     setSearchTerm(e.target.value);
//   };

//   const handleSortChange = (e) => {
//     setSortType(e.target.value);
//   };

//   const sortedEmployees = employees
//     .filter(
//       (employee) =>
//         employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//         employee.employeeId.toLowerCase().includes(searchTerm.toLowerCase())
//     )
//     .sort((a, b) => {
//       if (sortType === "name") {
//         return a.name.localeCompare(b.name);
//       } else if (sortType === "designation") {
//         return a.designation.localeCompare(b.designation);
//       } else if (sortType === "department") {
//         return a.department.localeCompare(b.department);
//       }
//       return 0;
//     });

//   return (
//     <div className="container mt-5">
//       <div className="row">
//         <div className="col-md-12 text-center">
//           <h1 className="mb-4">Employee Management System</h1>
//           <button
//             className="btn btn-primary mb-4"
//             onClick={() => setShowAddForm(!showAddForm)}
//           >
//             {showAddForm ? "Close Add Employee" : "Add Employee"}
//           </button>
//         </div>
//       </div>

//       {/* Search and Sort */}
//       <div className="row mb-4">
//         <div className="col-md-6">
//           <input
//             type="text"
//             className="form-control"
//             placeholder="Search by name or employee ID..."
//             value={searchTerm}
//             onChange={handleSearch}
//           />
//         </div>
//         <div className="col-md-6">
//           <select
//             className="form-control"
//             value={sortType}
//             onChange={handleSortChange}
//           >
//             <option value="name">Sort by Name</option>
//             <option value="designation">Sort by Designation</option>
//             <option value="department">Sort by Department</option>
//           </select>
//         </div>
//       </div>

//       {showAddForm && (
//         <div className="row mb-5">
//           <div className="col-md-6 offset-md-3">
//             <div className="card">
//               <div className="card-header">
//                 <h3>Add Employee</h3>
//               </div>
//               <div className="card-body">
//                 <form>
//                   {error && <div className="alert alert-danger">{error}</div>}
//                   <div className="form-group mb-3">
//                     <label>Name</label>
//                     <input
//                       type="text"
//                       className="form-control"
//                       value={newEmployee.name}
//                       onChange={(e) =>
//                         setNewEmployee({ ...newEmployee, name: e.target.value })
//                       }
//                     />
//                   </div>
//                   <div className="form-group mb-3">
//                     <label>Employee ID</label>
//                     <input
//                       type="text"
//                       className="form-control"
//                       value={newEmployee.employeeId}
//                       onChange={(e) =>
//                         setNewEmployee({
//                           ...newEmployee,
//                           employeeId: e.target.value,
//                         })
//                       }
//                     />
//                   </div>
//                   <div className="form-group mb-3">
//                     <label>Designation</label>
//                     <input
//                       type="text"
//                       className="form-control"
//                       value={newEmployee.designation}
//                       onChange={(e) =>
//                         setNewEmployee({
//                           ...newEmployee,
//                           designation: e.target.value,
//                         })
//                       }
//                     />
//                   </div>
//                   <div className="form-group mb-3">
//                     <label>Department</label>
//                     <input
//                       type="text"
//                       className="form-control"
//                       value={newEmployee.department}
//                       onChange={(e) =>
//                         setNewEmployee({
//                           ...newEmployee,
//                           department: e.target.value,
//                         })
//                       }
//                     />
//                   </div>
//                   <div className="form-group mb-3">
//                     <label>Email</label>
//                     <input
//                       type="email"
//                       className="form-control"
//                       value={newEmployee.email}
//                       onChange={(e) =>
//                         setNewEmployee({
//                           ...newEmployee,
//                           email: e.target.value,
//                         })
//                       }
//                     />
//                   </div>
//                   <div className="form-group mb-3">
//                     <label>Phone</label>
//                     <input
//                       type="text"
//                       className="form-control"
//                       value={newEmployee.phone}
//                       onChange={(e) =>
//                         setNewEmployee({
//                           ...newEmployee,
//                           phone: e.target.value,
//                         })
//                       }
//                     />
//                   </div>
//                   <div className="form-group mb-3">
//                     <label>Address</label>
//                     <input
//                       type="text"
//                       className="form-control"
//                       value={newEmployee.address}
//                       onChange={(e) =>
//                         setNewEmployee({
//                           ...newEmployee,
//                           address: e.target.value,
//                         })
//                       }
//                     />
//                   </div>
//                   <div className="form-group mb-3">
//                     <label>Job Title</label>
//                     <input
//                       type="text"
//                       className="form-control"
//                       value={newEmployee.jobTitle}
//                       onChange={(e) =>
//                         setNewEmployee({
//                           ...newEmployee,
//                           jobTitle: e.target.value,
//                         })
//                       }
//                     />
//                   </div>
//                   <div className="form-group mb-3">
//                     <label>Reports To</label>
//                     <input
//                       type="text"
//                       className="form-control"
//                       value={newEmployee.reportsTo}
//                       onChange={(e) =>
//                         setNewEmployee({
//                           ...newEmployee,
//                           reportsTo: e.target.value,
//                         })
//                       }
//                     />
//                   </div>
//                   <div className="form-group mb-3">
//                     <label>Job Description</label>
//                     <input
//                       type="text"
//                       className="form-control"
//                       value={newEmployee.jobDescription}
//                       onChange={(e) =>
//                         setNewEmployee({
//                           ...newEmployee,
//                           jobDescription: e.target.value,
//                         })
//                       }
//                     />
//                   </div>

//                   <button
//                     type="button"
//                     className="btn btn-success"
//                     onClick={handleAddEmployee}
//                   >
//                     Add Employee
//                   </button>
//                 </form>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       <div className="row">
//         <div className="col-md-12">
//           <h2 className="text-center">Employee List</h2>
//           <table className="table table-bordered">
//             <thead>
//               <tr>
//                 <th>Name</th>
//                 <th>Employee ID</th>
//                 <th>Designation</th>
//                 <th>Department</th>
//                 <th>Email</th>
//                 <th>Phone</th>
//                 <th>Address</th>
//                 <th>Job Title</th>
//                 <th>Reports To</th>
//                 <th>Job Description</th>
//                 <th>Actions</th>
//               </tr>
//             </thead>
//             <tbody>
//               {sortedEmployees.map((employee) => (
//                 <tr key={employee.id}>
//                   <td>{employee.name}</td>
//                   <td>{employee.employeeId}</td>
//                   <td>{employee.designation}</td>
//                   <td>{employee.department}</td>
//                   <td>{employee.email}</td>
//                   <td>{employee.phone}</td>
//                   <td>{employee.address}</td>
//                   <td>{employee.jobTitle}</td>
//                   <td>{employee.reportsTo}</td>
//                   <td>{employee.jobDescription}</td>
//                   <td>
//                     <button
//                       className="btn btn-warning mr-2"
//                       onClick={() => setEditingEmployee(employee)}
//                     >
//                       Edit
//                     </button>
//                     <button
//                       className="btn btn-danger"
//                       onClick={() => handleDeleteEmployee(employee.id)}
//                     >
//                       Delete
//                     </button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default EmployeePage;

import React, { useState, useEffect } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";

const EmployeePage = () => {
  const [employees, setEmployees] = useState([]);
  const [newEmployee, setNewEmployee] = useState({
    name: "",
    employeeId: "",
    designation: "",
    department: "",
    email: "",
    phone: "",
    address: "",
    jobTitle: "",
    reportsTo: "",
    jobDescription: "",
  });
  const [showAddForm, setShowAddForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortType, setSortType] = useState("name");
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const response = await axios.get("http://127.0.0.1:8000/api/employee/");
      setEmployees(response.data);
    } catch (error) {
      console.error("Error fetching employees:", error);
    }
  };

  const handleAddOrUpdateEmployee = async () => {
    if (
      !newEmployee.name ||
      !newEmployee.employeeId ||
      !newEmployee.email ||
      !newEmployee.phone
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    try {
      if (editingEmployee) {
        // Update existing employee
        const response = await axios.put(
          `http://127.0.0.1:8000/api/employee/${editingEmployee.id}/`,
          newEmployee
        );
        setEmployees(
          employees.map((emp) =>
            emp.id === editingEmployee.id ? response.data : emp
          )
        );
        setEditingEmployee(null);
      } else {
        // Add new employee
        const response = await axios.post(
          "http://127.0.0.1:8000/api/employee/",
          newEmployee
        );
        setEmployees([...employees, response.data]);
      }
      resetForm();
    } catch (error) {
      console.error("Error saving employee:", error);
      setError("Error saving employee.");
    }
  };

  const handleDeleteEmployee = async (id) => {
    try {
      await axios.delete(`http://127.0.0.1:8000/api/employee/${id}/`);
      setEmployees(employees.filter((employee) => employee.id !== id));
    } catch (error) {
      console.error("Error deleting employee:", error);
    }
  };

  const handleEditEmployee = (employee) => {
    setEditingEmployee(employee);
    setNewEmployee(employee);
    setShowAddForm(true); // Show the form when editing
  };

  const resetForm = () => {
    setNewEmployee({
      name: "",
      employeeId: "",
      designation: "",
      department: "",
      email: "",
      phone: "",
      address: "",
      jobTitle: "",
      reportsTo: "",
      jobDescription: "",
    });
    setShowAddForm(false);
    setError("");
  };

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleSortChange = (e) => {
    setSortType(e.target.value);
  };

  const sortedEmployees = employees
    .filter(
      (employee) =>
        employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        employee.employeeId.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      if (sortType === "name") {
        return a.name.localeCompare(b.name);
      } else if (sortType === "designation") {
        return a.designation.localeCompare(b.designation);
      } else if (sortType === "department") {
        return a.department.localeCompare(b.department);
      }
      return 0;
    });

  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-md-12 text-center">
          <h1 className="mb-4">Employee Management System</h1>
          <button
            className="btn btn-primary mb-4"
            onClick={() => {
              resetForm();
              setShowAddForm(!showAddForm);
            }}
          >
            {showAddForm ? "Close Form" : "Add Employee"}
          </button>
        </div>
      </div>

      <div className="row mb-4">
        <div className="col-md-6">
          <input
            type="text"
            className="form-control"
            placeholder="Search by name or employee ID..."
            value={searchTerm}
            onChange={handleSearch}
          />
        </div>
        <div className="col-md-6">
          <select
            className="form-control"
            value={sortType}
            onChange={handleSortChange}
          >
            <option value="name">Sort by Name</option>
            <option value="designation">Sort by Designation</option>
            <option value="department">Sort by Department</option>
          </select>
        </div>
      </div>

      {showAddForm && (
        <div className="row mb-5">
          <div className="col-md-6 offset-md-3">
            <div className="card">
              <div className="card-header">
                <h3>{editingEmployee ? "Edit Employee" : "Add Employee"}</h3>
              </div>
              <div className="card-body">
                <form>
                  {error && <div className="alert alert-danger">{error}</div>}
                  <div className="form-group mb-3">
                    <label>Name</label>
                    <input
                      type="text"
                      className="form-control"
                      value={newEmployee.name}
                      onChange={(e) =>
                        setNewEmployee({ ...newEmployee, name: e.target.value })
                      }
                    />
                  </div>
                  <div className="form-group mb-3">
                    <label>Employee ID</label>
                    <input
                      type="text"
                      className="form-control"
                      value={newEmployee.employeeId}
                      onChange={(e) =>
                        setNewEmployee({
                          ...newEmployee,
                          employeeId: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="form-group mb-3">
                    <label>Designation</label>
                    <input
                      type="text"
                      className="form-control"
                      value={newEmployee.designation}
                      onChange={(e) =>
                        setNewEmployee({
                          ...newEmployee,
                          designation: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="form-group mb-3">
                    <label>Department</label>
                    <input
                      type="text"
                      className="form-control"
                      value={newEmployee.department}
                      onChange={(e) =>
                        setNewEmployee({
                          ...newEmployee,
                          department: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="form-group mb-3">
                    <label>Email</label>
                    <input
                      type="email"
                      className="form-control"
                      value={newEmployee.email}
                      onChange={(e) =>
                        setNewEmployee({
                          ...newEmployee,
                          email: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="form-group mb-3">
                    <label>Phone</label>
                    <input
                      type="text"
                      className="form-control"
                      value={newEmployee.phone}
                      onChange={(e) =>
                        setNewEmployee({
                          ...newEmployee,
                          phone: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="form-group mb-3">
                    <label>Address</label>
                    <input
                      type="text"
                      className="form-control"
                      value={newEmployee.address}
                      onChange={(e) =>
                        setNewEmployee({
                          ...newEmployee,
                          address: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="form-group mb-3">
                    <label>Job Title</label>
                    <input
                      type="text"
                      className="form-control"
                      value={newEmployee.jobTitle}
                      onChange={(e) =>
                        setNewEmployee({
                          ...newEmployee,
                          jobTitle: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="form-group mb-3">
                    <label>Reports To</label>
                    <input
                      type="text"
                      className="form-control"
                      value={newEmployee.reportsTo}
                      onChange={(e) =>
                        setNewEmployee({
                          ...newEmployee,
                          reportsTo: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="form-group mb-3">
                    <label>Job Description</label>
                    <input
                      type="text"
                      className="form-control"
                      value={newEmployee.jobDescription}
                      onChange={(e) =>
                        setNewEmployee({
                          ...newEmployee,
                          jobDescription: e.target.value,
                        })
                      }
                    />
                  </div>

                  <button
                    type="button"
                    className="btn btn-success"
                    onClick={handleAddOrUpdateEmployee}>
                                        
                    {editingEmployee ? "Update Employee" : "Add Employee"}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="row">
        <div className="col-md-12">
          <h2 className="text-center">Employee List</h2>
          <table className="table table-bordered">
            <thead>
              <tr>
                <th>Name</th>
                <th>Employee ID</th>
                <th>Designation</th>
                <th>Department</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Address</th>
                <th>Job Title</th>
                <th>Reports To</th>
                <th>Job Description</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {sortedEmployees.map((employee) => (
                <tr key={employee.id}>
                  <td>{employee.name}</td>
                  <td>{employee.employeeId}</td>
                  <td>{employee.designation}</td>
                  <td>{employee.department}</td>
                  <td>{employee.email}</td>
                  <td>{employee.phone}</td>
                  <td>{employee.address}</td>
                  <td>{employee.jobTitle}</td>
                  <td>{employee.reportsTo}</td>
                  <td>{employee.jobDescription}</td>
                  <td>
                    <button
                      className="btn btn-warning mr-2"
                      onClick={() => handleEditEmployee(employee)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-danger"
                      onClick={() => handleDeleteEmployee(employee.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default EmployeePage;

