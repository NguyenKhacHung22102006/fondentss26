import { useParams } from "react-router-dom";

function Student() {
  const { name } = useParams<{ name: string }>();

  return (
    <div className="p-5">
      <h1 className="text-2xl font-bold">Thông tin sinh viên</h1>
      <p className="mt-3">
        Tên sinh viên là: <span className="text-green-600">{name}</span>
      </p>
    </div>
  );
}

export default Student;
