import "../src/styles/globals.css"; // ✅ TailwindCSS entry
import { AuthProvider } from "@/context/AuthContext";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Toaster } from "react-hot-toast";
import TokenHandler from "@/common/components/TokenHandler";
import Favicon from "../src/common/components/Favicon";
import { ScriptLayout } from "@/modules/client/common/layouts/ScriptLayout";
import { QueryProvider } from "@/modules/client/common/providers/QueryProvider";
import { Suspense } from "react";
import { Montserrat } from "next/font/google";
import MockBackendInit from "@/mocks/MockBackendInit";

const montserrat = Montserrat({
  subsets: ["latin", "latin-ext", "vietnamese"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <head>
        <Favicon />
      </head>
      <body className={montserrat.className}>
        <Suspense>
          <QueryProvider>
            <ScriptLayout>
              <AuthProvider>
                <MockBackendInit />
                <TokenHandler />
                <ToastContainer
                  position="bottom-right"
                  autoClose={3000}
                  hideProgressBar={false}
                  newestOnTop
                  closeOnClick
                  rtl={false}
                  pauseOnFocusLoss
                  draggable
                  pauseOnHover
                  theme="light"
                />
                {children}
                <Toaster />
              </AuthProvider>
            </ScriptLayout>
          </QueryProvider>
        </Suspense>
      </body>
    </html>
  );
}
