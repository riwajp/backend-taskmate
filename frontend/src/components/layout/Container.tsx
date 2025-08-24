export default function Container({ children }: { children: React.ReactNode }) {
  return (
    <div className="container w-full max-w-[800px]  p-4 mx-auto ">
      {children}
    </div>
  );
}
