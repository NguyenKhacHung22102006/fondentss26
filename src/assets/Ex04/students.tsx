import { useSearchParams } from "react-router-dom";

function Student() {
  const [searchParams] = useSearchParams();
  const studentName = searchParams.get("studentName");

  return (
    <div className="p-5">
      <h1 className="text-2xl font-bold">Thông tin sinh viên</h1>
      <p className="mt-3">
        studentName = <span className="text-green-600">{studentName}</span>
      </p>
    </div>
  );
}

export default Student;
