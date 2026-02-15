import React from "react";
import { FaShippingFast, FaGlobeAmericas, FaTags, FaHeadset } from "react-icons/fa";

const features = [
  {
    icon: <FaShippingFast className="text-3xl text-[#4A6FA5]" />,
    title: "Giao hàng miễn phí",
    description: "Cho đơn hàng từ 500K",
  },
  {
    icon: <FaGlobeAmericas className="text-3xl text-[#4A6FA5]" />,
    title: "Sản phẩm chất lượng",
    description: "Tiêu chuẩn quốc tế",
  },
  {
    icon: <FaTags className="text-3xl text-[#4A6FA5]" />,
    title: "Giá cả cạnh tranh",
    description: "Cam kết giá tốt nhất",
  },
  {
    icon: <FaHeadset className="text-3xl text-[#4A6FA5]" />,
    title: "Hỗ trợ 24/7",
    description: "Tư vấn mọi lúc",
  },
];

const FeatureBar: React.FC = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {features.map((feature, index) => (
        <div
          key={index}
          className="bg-white p-6 border-l-4 border-[#4A6FA5] shadow-md flex items-center"
        >
          <div className="mr-4">{feature.icon}</div>
          <div>
            <h3 className="font-bold text-gray-800">{feature.title}</h3>
            <p className="text-sm text-gray-600">{feature.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default FeatureBar; 