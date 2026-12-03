import MailFirstHeader from '@/components/home/MailFirstHeader';
import MailFirstFooter from '@/components/home/MailFirstFooter';

export default function DefaultLayout({ children }) {
  return (
    <>
      <MailFirstHeader />
      <main id="main-content" className="flex-grow">{children}</main>
      <MailFirstFooter />
    </>
  );
}
