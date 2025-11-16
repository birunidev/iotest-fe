import { DM_Sans } from "next/font/google";
import Header from "./header";
import Footer from "./footer";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className={dmSans.className}>
      <Header />
      {children}
      <Footer />
    </div>
  );
}
