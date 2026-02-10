import { Footer } from "../../UI/Footer";
import { Header } from "../../UI/Header";

export const Layout = () => {
  return (
    <div>
      <Header />
      <outlet />
      <Footer />
    </div>
  );
};
