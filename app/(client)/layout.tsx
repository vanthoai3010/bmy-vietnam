import { ProductsProvider } from "@/context/ProductsContext";
import ClientLayout from "@/modules/client/common/layouts/ClientLayout";

export const metadata = {
  title: "Mua sắm đồ trang trí",
  description: "Cửa hàng mua sắm, nội thất và quà tặng hàng đầu",
};

export default function ClientLayoutApp({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ClientLayout>
      <ProductsProvider>{children}</ProductsProvider>
    </ClientLayout>
  );
}
