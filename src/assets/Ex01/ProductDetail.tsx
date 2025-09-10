import { useParams } from "react-router-dom";

function ProductDetail() {
  const { id } = useParams<{ id: string }>();

  return (
    <div className="p-5">
      <h1 className="text-2xl font-bold">Chi tiết sản phẩm</h1>
      <p className="mt-3">
        ID sản phẩm là: <span className="text-blue-600">{id}</span>
      </p>
    </div>
  );
}

export default ProductDetail;
