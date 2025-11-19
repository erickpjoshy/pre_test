import Footer from '@/components/shared/Footer';
import Header from '@/components/shared/Header';
import StickyTabContainer from '@/components/shared/StickyTabContainer';
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="root-layout">
      <Header />
      <StickyTabContainer />
      {children}
      <Footer />
    </div>
  );
}
