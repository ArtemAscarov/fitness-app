import Footer from "@/widgets/Footer";

type Props = {
  children: React.ReactNode;
};

export default function layout({ children }: Props) {
  return (
    <div>
      <main>{children}</main>
      <Footer />
    </div>
  );
}
