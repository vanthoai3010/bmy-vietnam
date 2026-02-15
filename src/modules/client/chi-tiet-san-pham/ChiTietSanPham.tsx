import React from 'react'
import Banner from './components/Banner'
import ChungToiLamGi from './components/ChungToiLamGi'
import HoatDongCuThe from './components/HoatDongCuThe'
import Contact from '../home/components/Contact'

const ChiTietDichVu = () => {
  return (
    <div>
        <Banner 
          title="PHÁ KÉN" 
          description="Phá bỏ lớp kén, áp dụng các quy trình, kiến thức, kỹ năng, cần thiết về phương pháp nghiên cứu thị trường, mở rộng vùng nguyên liệu, đạt các chứng nhận Quốc tế"
        />
        <ChungToiLamGi/>
        <HoatDongCuThe/>
        <Contact/>
    </div>
  )
}

export default ChiTietDichVu