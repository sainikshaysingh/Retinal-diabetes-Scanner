export default function Navbar() {
  return (
    <div className="fixed top-0 w-full bg-white shadow-sm px-10 py-4 flex justify-between items-center z-50">

      <h1 className="text-xl font-bold text-[#1d3557]">
        Retina<span className="text-[#2a9df4]">AI</span>
      </h1>

      <div className="flex gap-8 text-gray-600">
        <a href="#">About</a>
        <a href="#">Departments</a>
        <a href="#">Contact</a>
        <a href="/dashboard" target="_blank">Dashboard</a>
      </div>

      <button className="border px-4 py-1 rounded-full text-sm">
        Sign In
      </button>
    </div>
  );
}