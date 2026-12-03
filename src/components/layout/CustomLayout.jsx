import MailFirstHeader from "@/components/home/MailFirstHeader";
import Footer from "./Footer";

export default function CustomLayout({ children, logoVariant, headerColor, textColor, hideFooterJumbo }) {
  return (
    <>
      <MailFirstHeader />
      <main id="main-content" className="flex-grow">{children}</main>
      <Footer hideFooterJumbo={hideFooterJumbo} />
    </>
  );
}
