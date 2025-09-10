import { useState } from "react";
import { useSearchParams } from "react-router-dom";

function Student() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [inputValue, setInputValue] = useState("");

  // Lấy giá trị studentName từ URL
  const studentName = searchParams.get("studentName");

  const handleSearch = () => {
    if (inputValue.trim()) {
      setSearchParams({ studentName: inputValue });
    }
  };

  return (
    <div className="p-5">
      <h1 className="text-2xl font-bold mb-4">Tìm kiếm sinh viên</h1>

      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Nhập từ khóa tìm kiếm"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          className="border p-2 rounded w-64"
        />
        <button
          onClick={handleSearch}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Tìm kiếm
        </button>
      </div>

      {studentName && (
        <p className="mt-5">
           Kết quả tìm kiếm: <span className="font-semibold">{studentName}</span>
        </p>
      )}
    </div>
  );
}

export default Student;
