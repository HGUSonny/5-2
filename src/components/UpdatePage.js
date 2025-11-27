import React, { useEffect, useState, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import { getItem, updateItem } from "../api";

function UpdatePage() {
  const [searchParams] = useSearchParams();
  const id = searchParams.get("id");

  const [form, setForm] = useState({
    Number: "",
    Name: "",
    Major: "",
    semester: "",
  });

  const [editCount, setEditCount] = useState(0);

  const numberRef = useRef(null);
  const nameRef = useRef(null);
  const semesterRef = useRef(null);

  useEffect(() => {
    if (!id) return;
    (async () => {
      try {
        const data = await getItem(id);
        setForm({
          Number: data.Number ?? "",
          Name: data.Name ?? "",
          Major: data.Major ?? "",
          semester: data.semester ?? "",
        });
      } catch (err) {
        console.error(err);
        alert("수정 데이터 로딩 실패");
      }
    })();
  }, [id]);

  const validateField = (key, value) => {
    if (key === "Number" && !value.toString().trim()) {
      alert("학번(Number)은 비워둘 수 없습니다.");
      numberRef.current?.focus();
      return false;
    }
    if (key === "Name" && !value.trim()) {
      alert("이름(Name)은 비워둘 수 없습니다.");
      nameRef.current?.focus();
      return false;
    }
    if (key === "semester") {
      if (!value.toString().trim() || isNaN(Number(value))) {
        alert("학기(semester)는 숫자여야 합니다.");
        semesterRef.current?.focus();
        return false;
      }
    }
    return true;
  };

  const handleChange = async (key, value) => {
    const updated = { ...form, [key]: value };
    setForm(updated);

    if (!validateField(key, value)) return;

    setEditCount((prev) => prev + 1);

    try {
      await updateItem(id, {
        Number: Number(updated.Number),
        Name: updated.Name.trim(),
        Major: updated.Major.trim(),
        semester: Number(updated.semester),
      });
    } catch (err) {
      console.error(err);
      alert("서버 업데이트 실패");
    }
  };

  if (!id) return <div>id가 필요합니다.</div>;

  return (
    <div>
      <h2>Update Page</h2>
      <p className="text-muted">총 수정 횟수: {editCount}회</p>

      <div className="card p-3">
        <div className="mb-3">
          <label className="form-label">Number</label>
          <input
            ref={numberRef}
            type="number"
            className="form-control"
            value={form.Number}
            onChange={(e) => handleChange("Number", e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Name</label>
          <input
            ref={nameRef}
            type="text"
            className="form-control"
            value={form.Name}
            onChange={(e) => handleChange("Name", e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Major</label>
          <input
            type="text"
            className="form-control"
            value={form.Major}
            onChange={(e) => handleChange("Major", e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Semester</label>
          <input
            ref={semesterRef}
            type="number"
            className="form-control"
            value={form.semester}
            onChange={(e) => handleChange("semester", e.target.value)}
          />
        </div>

        <div className="alert alert-info mt-2">
          이 페이지는 각 input 값이 변경될 때마다 자동으로 서버에 저장됩니다.
          (별도의 "수정" 버튼 없음)
        </div>
      </div>
    </div>
  );
}

export default UpdatePage;
