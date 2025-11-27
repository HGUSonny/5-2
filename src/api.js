const BASE_URL = "https://691728f6a7a34288a27fc066.mockapi.io/v1/students";

export async function getItems() {
  const res = await fetch(BASE_URL);
  if (!res.ok) throw new Error("목록 불러오기 실패");
  return res.json();
}

export async function getItem(id) {
  const res = await fetch(`${BASE_URL}/${id}`);
  if (!res.ok) throw new Error("상세 불러오기 실패");
  return res.json();
}

export async function createItem(data) {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("생성 실패");
  return res.json();
}

export async function updateItem(id, data) {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("수정 실패");
  return res.json();
}

export async function deleteItem(id) {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("삭제 실패");
  return res.json();
}
