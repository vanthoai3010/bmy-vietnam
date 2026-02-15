export default function About() {
  return (
    <>
      <div className="about-page">
        <div className=" mx-auto px-4 md:px-6 py-8">
          {/* Logo và tiêu đề */}
          <div className="flex flex-col items-center justify-center mb-8">
            <img
              src="/logo-b.png"
              alt="Logo của Điện Thoại Vui - Cung cấp điện thoại chính hãng"
              className="w-32 md:w-48 mb-4"
            />
          </div>

          {/* Giới thiệu */}
          <div className="bg-white border p-6 mb-8">
            <h1 className="text-xl font-semibold mb-4 text-[#D7031A]">
              CHÚNG TÔI LÀ AI
            </h1>
            <p className="mb-4">
              <span className="font-semibold italic">ĐIỆN THOẠI VUI</span> là
              thương hiệu chuyên cung cấp các sản phẩm điện thoại chính hãng
              tại Việt Nam. Được thành lập vào ngày 29 tháng 06 năm 2021,
              chúng tôi đã và đang không ngừng phát triển nhằm mang đến cho
              khách hàng những sản phẩm điện thoại chất lượng với giá cả cạnh tranh.
            </p>
            <p className="mb-4">
              Với phương châm{" "}
              <span className="font-semibold italic text-[#D7031A]">
                &quot;Công nghệ vui - Giá cả hợp lý&quot;
              </span>
              , <span className="font-semibold italic">ĐIỆN THOẠI VUI</span>{" "}
              mong muốn mỗi sản phẩm của chúng tôi không chỉ là một thiết bị công nghệ,
              mà còn là người bạn đồng hành đáng tin cậy trong cuộc sống của bạn.
            </p>
            <p className="mb-4">
              Hoạt động với giấy chứng nhận đăng ký kinh doanh số 0318900299 do
              Sở Kế Hoạch và Đầu tư Thành phố Hồ Chí Minh cấp ngày 03/04/2025,{" "}
              <span className="font-semibold italic">ĐIỆN THOẠI VUI</span> đã và
              đang từng bước khẳng định vị thế của mình trên thị trường điện thoại
              di động Việt Nam.
            </p>
            <p className="mb-4">
              Chúng tôi hiểu rằng mỗi khách hàng đều có nhu cầu riêng, và
              chúng tôi muốn góp phần đáp ứng nhu cầu đó thông qua những sản
              phẩm và dịch vụ chất lượng.
            </p>
          </div>

          {/* Tầm nhìn & Sứ mệnh */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="bg-white border p-6">
              <h2 className="text-xl font-semibold mb-4 text-[#D7031A]">
                TẦM NHÌN
              </h2>
              <p className="mb-3">
                <span className="font-semibold italic">ĐIỆN THOẠI VUI</span>{" "}
                hướng đến việc trở thành thương hiệu hàng đầu trong lĩnh vực
                bán lẻ điện thoại tại Việt Nam, cung cấp những sản phẩm chất
                lượng, đa dạng về mẫu mã và giá cả hợp lý.
              </p>
              <p>
                Chúng tôi không chỉ đơn thuần bán sản phẩm, mà còn mang đến
                những giải pháp công nghệ toàn diện, tư vấn cho khách hàng lựa chọn
                thiết bị phù hợp nhất với nhu cầu sử dụng của mình.
              </p>
            </div>
            <div className="bg-white border p-6">
              <h2 className="text-xl font-semibold mb-4 text-[#D7031A]">
                SỨ MỆNH
              </h2>
              <p className="mb-3">
                Sứ mệnh của{" "}
                <span className="font-semibold italic">ĐIỆN THOẠI VUI</span> là
                mang đến những sản phẩm công nghệ chất lượng, hiện đại và phù hợp cho
                mọi người dùng Việt Nam.
              </p>
              <ul className="list-disc list-inside space-y-1">
                <li>Dịch vụ chăm sóc khách hàng tận tâm</li>
                <li>Miễn phí giao hàng toàn quốc</li>
                <li>Các chính sách bảo hành và đổi trả linh hoạt</li>
                <li>Tư vấn chuyên nghiệp về sản phẩm</li>
              </ul>
            </div>
          </div>

          {/* Sản phẩm chính */}
          <div className="bg-white border p-6 mb-8">
            <h2 className="text-xl font-semibold mb-4 text-[#D7031A]">
              DANH MỤC SẢN PHẨM CHÍNH
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-medium text-lg mb-3">Điện thoại</h3>
                <ul className="list-disc list-inside space-y-2">
                  <li>iPhone</li>
                  <li>Samsung</li>
                  <li>Xiaomi</li>
                  <li>OPPO</li>
                  <li>Vivo</li>
                </ul>
              </div>
              <div>
                <h3 className="font-medium text-lg mb-3">
                  Phụ kiện
                </h3>
                <ul className="list-disc list-inside space-y-2">
                  <li>Ốp lưng</li>
                  <li>Tai nghe</li>
                  <li>Sạc dự phòng</li>
                  <li>Cáp sạc</li>
                  <li>Miếng dán màn hình</li>
                  <li>Giá đỡ điện thoại</li>
                  <li>Phụ kiện khác</li>
                </ul>
              </div>
            </div>
            <p className="mt-4">
              Tất cả sản phẩm của{" "}
              <span className="font-semibold italic">ĐIỆN THOẠI VUI</span> đều
              được lựa chọn kỹ lưỡng, đảm bảo chất lượng và chính hãng 100%.
            </p>
          </div>

          {/* Dịch vụ của chúng tôi */}
          <div className="bg-white border p-6 mb-8">
            <h2 className="text-xl font-semibold mb-4 text-[#D7031A]">
              DỊCH VỤ CỦA CHÚNG TÔI
            </h2>
            <p className="mb-4">
              Bên cạnh việc cung cấp các sản phẩm điện thoại,{" "}
              <span className="font-semibold italic">ĐIỆN THOẠI VUI</span> còn
              cung cấp nhiều dịch vụ giá trị gia tăng để đảm bảo trải nghiệm mua
              sắm tốt nhất cho khách hàng:
            </p>
            <ul className="list-disc list-inside space-y-2 mb-4">
              <li>
                <span className="font-medium">Tư vấn sản phẩm:</span>{" "}
                Với đội ngũ nhân viên giàu kinh nghiệm, chúng tôi sẵn sàng tư
                vấn và giúp bạn lựa chọn những sản phẩm phù hợp với nhu cầu và
                ngân sách.
              </li>
              <li>
                <span className="font-medium">
                  Miễn phí giao hàng toàn quốc:
                </span>{" "}
                Cam kết giao hàng miễn phí đến tận nơi trên toàn quốc, đảm bảo
                sản phẩm đến tay khách hàng một cách nhanh chóng và an toàn.
              </li>
              <li>
                <span className="font-medium">
                  Chính sách đổi trả linh hoạt:
                </span>{" "}
                Chấp nhận đổi trả trong vòng 7 ngày nếu sản phẩm không đúng như
                mô tả hoặc có lỗi từ nhà sản xuất.
              </li>
              <li>
                <span className="font-medium">
                  Dịch vụ chăm sóc khách hàng 24/7:
                </span>{" "}
                Luôn sẵn sàng hỗ trợ và giải đáp mọi thắc mắc của khách hàng qua
                hotline 0919 14 04 90.
              </li>
            </ul>
          </div>

          {/* Cam kết của chúng tôi */}
          <div className="bg-white border p-6 mb-8">
            <h2 className="text-xl font-semibold mb-4 text-[#D7031A]">
              CAM KẾT CỦA CHÚNG TÔI
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="border rounded-md p-4">
                <h3 className="font-medium text-lg mb-2">Chất Lượng</h3>
                <p>
                  Mọi sản phẩm tại{" "}
                  <span className="font-semibold italic">ĐIỆN THOẠI VUI</span>{" "}
                  đều được kiểm tra kỹ lưỡng và đảm bảo chính hãng 100%.
                </p>
              </div>
              <div className="border rounded-md p-4">
                <h3 className="font-medium text-lg mb-2">Uy Tín</h3>
                <p>
                  Lấy sự hài lòng của khách hàng làm thước đo thành công, chúng
                  tôi luôn giữ chữ tín trong mọi giao dịch.
                </p>
              </div>
              <div className="border rounded-md p-4">
                <h3 className="font-medium text-lg mb-2">Tận Tâm</h3>
                <p>
                  Chúng tôi luôn lắng nghe, thấu hiểu và đặt mình vào vị trí của
                  khách hàng để cung cấp dịch vụ tốt nhất.
                </p>
              </div>
            </div>
          </div>

          {/* Cuối trang - Bổ sung logo và slogan */}
          <div className="mt-10 mb-8 flex flex-col items-center">
            <p className="text-xl font-medium text-[#D7031A] italic">
              &quot;Công nghệ vui - Giá cả hợp lý&quot;{" "}
            </p>
          </div>

          {/* Thông tin liên hệ */}
          <div className="bg-gray-50 p-6 border">
            <h2 className="text-xl font-semibold mb-4">THÔNG TIN LIÊN HỆ</h2>
            <div className="mb-2">
              <span className="font-medium">ĐIỆN THOẠI VUI</span>
            </div>
            <div className="mb-2">
              <span className="font-medium">Công Ty:</span> CÔNG TY TNHH ĐIỆN THOẠI VUI
            </div>
            <div className="mb-2">
              <span className="font-medium">MST:</span> 0318900299
            </div>
            <div className="mb-2">
              <span className="font-medium">GPKD cấp ngày:</span> 03 tháng 04
              năm 2025
            </div>
            <div className="mb-2">
              <span className="font-medium">Hotline:</span> 0919.14.04.90 (24/7)
            </div>
            <div className="mb-2">
              <span className="font-medium">Email:</span>{" "}
              dienthoaivui.vn@gmail.com
            </div>
            <div className="mb-2">
              <span className="font-medium">Địa Chỉ:</span> 63C, Nguyễn Thượng
              Hiền, Phường 5, Bình Thạnh, TP.HCM
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
