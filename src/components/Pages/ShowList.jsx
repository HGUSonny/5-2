import React, { useEffect, useState } from "react";

const API_URL = "https://691728f6a7a34288a27fc066.mockapi.io/v1/students";

function ShowList() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [current, setCurrent] = useState({
    id: "",
    Number: "",
    Name: "",
    Major: "",
    semester: "",
  });

  const fetchStudents = async () => {
    setLoading(true);
    setErrorMsg("");
    try {
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error("데이터 불러오기 실패");
      const data = await res.json();
      setStudents(data);
    } catch (err) {
      console.error(err);
      setErrorMsg("데이터를 불러오는 중 오류가 발생했습니다.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const openAddModal = () => {
    setIsEditMode(false);
    setCurrent({
      id: "",
      Number: "",
      Name: "",
      Major: "",
      semester: "",
    });
    setIsModalOpen(true);
  };

  const openEditModal = (student) => {
    setIsEditMode(true);
    setCurrent({
      id: student.id,
      Number: student.Number,
      Name: student.Name,
      Major: student.Major,
      semester: student.semester,
    });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCurrent((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    const payload = {
      Number: Number(current.Number),
      Name: current.Name.trim(),
      Major: current.Major.trim(),
      semester: Number(current.semester),
    };

    try {
      if (isEditMode) {
        const res = await fetch(`${API_URL}/${current.id}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error("수정 실패");
      } else {
        const res = await fetch(API_URL, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error("추가 실패");
      }

      await fetchStudents();
      setIsModalOpen(false);
    } catch (err) {
      console.error(err);
      setErrorMsg("저장 중 오류가 발생했습니다.");
    }
  };

  const handleDelete = async (student) => {
    if (!window.confirm(`정말 삭제하시겠습니까? (이름: ${student.Name})`))
      return;

    try {
      const res = await fetch(`${API_URL}/${student.id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("삭제 실패");
      setStudents((prev) => prev.filter((s) => s.id !== student.id));
    } catch (err) {
      console.error(err);
      setErrorMsg("삭제 중 오류가 발생했습니다.");
    }
  };

  return (
    <div>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container-fluid">
          <span className="navbar-brand">React CRUD Demo</span>
        </div>
      </nav>

      <div className="container mt-4">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h2 className="mb-0">학생 목록 (MockAPI)</h2>
          <button className="btn btn-primary" onClick={openAddModal}>
            + 새 학생 추가
          </button>
        </div>

        {errorMsg && (
          <div className="alert alert-danger" role="alert">
            {errorMsg}
          </div>
        )}

        {loading && <p>불러오는 중...</p>}

        {!loading && (
          <div className="card">
            <div className="card-body">
              <div className="table-responsive">
                <table className="table table-striped table-hover align-middle">
                  <thead className="table-dark">
                    <tr>
                      <th>번호 (Number)</th>
                      <th>이름 (Name)</th>
                      <th>전공 (Major)</th>
                      <th>학기 (semester)</th>
                      <th>작업</th>
                    </tr>
                  </thead>
                  <tbody>
                    {students.map((st) => (
                      <tr key={st.id}>
                        <td>{st.Number}</td>
                        <td>{st.Name}</td>
                        <td>{st.Major}</td>
                        <td>{st.semester}</td>
                        <td>
                          <button
                            className="btn btn-sm btn-warning me-2"
                            onClick={() => openEditModal(st)}
                          >
                            수정
                          </button>
                          <button
                            className="btn btn-sm btn-danger"
                            onClick={() => handleDelete(st)}
                          >
                            삭제
                          </button>
                        </td>
                      </tr>
                    ))}

                    {students.length === 0 && (
                      <tr>
                        <td colSpan="5" className="text-center">
                          데이터가 없습니다.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>

      {isModalOpen && (
        <>
          <div className="modal-backdrop fade show"></div>

          <div
            className="modal fade show d-block"
            tabIndex="-1"
            role="dialog"
            aria-modal="true"
          >
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content">
                <div className="modal-header">
                  <h1 className="modal-title fs-5">
                    {isEditMode ? "학생 정보 수정" : "새 학생 추가"}
                  </h1>
                  <button
                    type="button"
                    className="btn-close"
                    onClick={closeModal}
                    aria-label="Close"
                  ></button>
                </div>
                <div className="modal-body">
                  <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                      <label className="form-label">번호 (Number)</label>
                      <input
                        type="number"
                        className="form-control"
                        name="Number"
                        value={current.Number}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="mb-3">
                      <label className="form-label">이름 (Name)</label>
                      <input
                        type="text"
                        className="form-control"
                        name="Name"
                        value={current.Name}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="mb-3">
                      <label className="form-label">전공 (Major)</label>
                      <input
                        type="text"
                        className="form-control"
                        name="Major"
                        value={current.Major}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="mb-3">
                      <label className="form-label">학기 (semester)</label>
                      <input
                        type="number"
                        className="form-control"
                        name="semester"
                        value={current.semester}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="d-flex justify-content-end">
                      <button
                        type="button"
                        className="btn btn-secondary me-2"
                        onClick={closeModal}
                      >
                        취소
                      </button>
                      <button type="submit" className="btn btn-primary">
                        저장
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default ShowList;
