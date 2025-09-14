export default function Home() {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] min-h-screen  sm:p-15">
      <main className="flex flex-col gap-[32px] row-start-2  sm:items-start">
        <div className="text-red-700">Main</div>
      </main>
      <footer className="row-start-3 flex gap-[24px] flex-wrap ">
        <div className="text-white">Footer</div>
      </footer>
    </div>
  );
}
