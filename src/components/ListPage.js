import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { getItems, deleteItem, createItem } from "../api";

function ListPage() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const [number, setNumber] = useState("");
  const [name, setName] = useState("");
  const [major, setMajor] = useState("");
  const [semester, setSemester] = useState("");

  const numberRef = useRef(null);
  const nameRef = useRef(null);
  const semesterRef = useRef(null);

  const navigate = useNavigate();

  const load = async () => {
    setLoading(true);
    setErrorMsg("");
    try {
      const data = await getItems();
      setStudents(data);
    } catch (err) {
      console.error(err);
      setErrorMsg("목록 불러오기 실패");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const validateCreate = () => {
    if (!number.toString().trim()) {
      alert("학번(Number)을 입력하세요.");
      numberRef.current?.focus();
      return false;
    }
    if (!name.trim()) {
      alert("이름(Name)을 입력하세요.");
      nameRef.current?.focus();
      return false;
    }
    if (!semester.toString().trim() || isNaN(Number(semester))) {
      alert("학기(semester)를 숫자로 입력하세요.");
      semesterRef.current?.focus();
      return false;
    }
    return true;
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!validateCreate()) return;

    try {
      await createItem({
        Number: Number(number),
        Name: name.trim(),
        Major: major.trim(),
        semester: Number(semester),
      });
      alert("학생이 추가되었습니다.");
      setNumber("");
      setName("");
      setMajor("");
      setSemester("");
      await load();
    } catch (err) {
      console.error(err);
      alert("추가 실패");
    }
  };

  const handleDelete = async (st) => {
    if (!window.confirm(`정말 삭제할까요? (이름: ${st.Name})`)) return;
    try {
      await deleteItem(st.id);
      setStudents((prev) => prev.filter((s) => s.id !== st.id));
    } catch (err) {
      console.error(err);
      alert("삭제 실패");
    }
  };

  const goDetail = (id) => navigate(`/detail?id=${id}`);
  const goUpdate = (id) => navigate(`/update?id=${id}`);

  return (
    <div>
      <h2>List Page</h2>

      {errorMsg && <div className="alert alert-danger">{errorMsg}</div>}

      <form className="card p-3 mb-4" onSubmit={handleCreate}>
        <h5 className="mb-3">새 학생 추가</h5>
        <div className="row g-2">
          <div className="col-md-3">
            <input
              ref={numberRef}
              type="number"
              className="form-control"
              placeholder="Number"
              value={number}
              onChange={(e) => setNumber(e.target.value)}
            />
          </div>
          <div className="col-md-3">
            <input
              ref={nameRef}
              type="text"
              className="form-control"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="col-md-3">
            <input
              type="text"
              className="form-control"
              placeholder="Major"
              value={major}
              onChange={(e) => setMajor(e.target.value)}
            />
          </div>
          <div className="col-md-2">
            <input
              ref={semesterRef}
              type="number"
              className="form-control"
              placeholder="Semester"
              value={semester}
              onChange={(e) => setSemester(e.target.value)}
            />
          </div>
          <div className="col-md-1 d-grid">
            <button type="submit" className="btn btn-primary">
              저장
            </button>
          </div>
        </div>
      </form>

      {loading ? (
        <div>로딩 중...</div>
      ) : (
        <table className="table table-striped table-bordered">
          <thead className="table-light">
            <tr>
              <th>ID</th>
              <th>Number</th>
              <th>Name</th>
              <th>Major</th>
              <th>Semester</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((st) => (
              <tr key={st.id}>
                <td>{st.id}</td>
                <td>{st.Number}</td>
                <td>{st.Name}</td>
                <td>{st.Major}</td>
                <td>{st.semester}</td>
                <td>
                  <button
                    className="btn btn-sm btn-info me-2"
                    onClick={() => goDetail(st.id)}
                  >
                    Detail
                  </button>
                  <button
                    className="btn btn-sm btn-warning me-2"
                    onClick={() => goUpdate(st.id)}
                  >
                    Update
                  </button>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => handleDelete(st)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {students.length === 0 && (
              <tr>
                <td colSpan="6" className="text-center">
                  데이터가 없습니다.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default ListPage;
