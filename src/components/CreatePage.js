import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { createItem } from "../api";

function CreatePage() {
  const [studentNumber, setStudentNumber] = useState("");
  const [name, setName] = useState("");
  const [major, setMajor] = useState("");
  const [semester, setSemester] = useState("");

  const numberRef = useRef(null);
  const nameRef = useRef(null);
  const semesterRef = useRef(null);

  const navigate = useNavigate();

  const validate = () => {
    if (!studentNumber.toString().trim()) {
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      await createItem({
        Number: Number(studentNumber),
        Name: name.trim(),
        Major: major.trim(),
        semester: Number(semester),
      });
      alert("생성 완료!");
      navigate("/list");
    } catch (err) {
      console.error(err);
      alert("생성 실패");
    }
  };

  return (
    <div>
      <h2>Create Page</h2>
      <form className="card p-3" onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Number (학번)</label>
          <input
            ref={numberRef}
            type="number"
            className="form-control"
            value={studentNumber}
            onChange={(e) => setStudentNumber(e.target.value)}
            placeholder="예: 22200384"
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Name</label>
          <input
            ref={nameRef}
            type="text"
            className="form-control"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="이름"
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Major</label>
          <input
            type="text"
            className="form-control"
            value={major}
            onChange={(e) => setMajor(e.target.value)}
            placeholder="전공"
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Semester</label>
          <input
            ref={semesterRef}
            type="number"
            className="form-control"
            value={semester}
            onChange={(e) => setSemester(e.target.value)}
            placeholder="학기 (숫자)"
          />
        </div>

        <button type="submit" className="btn btn-primary">
          Save
        </button>
      </form>
    </div>
  );
}

export default CreatePage;
