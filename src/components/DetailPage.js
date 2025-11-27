import React, { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { getItem } from "../api";

function DetailPage() {
  const [searchParams] = useSearchParams();
  const id = searchParams.get("id");
  const [student, setStudent] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!id) return;
    (async () => {
      try {
        const data = await getItem(id);
        setStudent(data);
      } catch (err) {
        console.error(err);
        alert("상세 불러오기 실패");
      }
    })();
  }, [id]);

  if (!id) return <div>id가 필요합니다.</div>;
  if (!student) return <div>로딩 중...</div>;

  return (
    <div>
      <h2>Detail Page</h2>
      <div className="card">
        <div className="card-body">
          <p>
            <strong>ID:</strong> {student.id}
          </p>
          <p>
            <strong>Number:</strong> {student.Number}
          </p>
          <p>
            <strong>Name:</strong> {student.Name}
          </p>
          <p>
            <strong>Major:</strong> {student.Major}
          </p>
          <p>
            <strong>Semester:</strong> {student.semester}
          </p>
        </div>
      </div>
      <button className="btn btn-secondary mt-3" onClick={() => navigate(-1)}>
        Back
      </button>
    </div>
  );
}

export default DetailPage;
