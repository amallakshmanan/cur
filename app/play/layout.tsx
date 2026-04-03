import Header from '../../components/Header/Header';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen">
      <div className="w-64">
        <Header variant="side" />
      </div>

      <div className="flex-1 p-6 overflow-y-auto">
        {children}
      </div>
    </div>
  );
}