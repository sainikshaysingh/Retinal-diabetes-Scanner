export default function Hero() {
  return (
    <div className="bg-[#e9f3fa] pt-28 pb-20 px-10 relative">

      {/* Background wave */}
      <div className="absolute bottom-0 left-0 w-full h-40 bg-white rounded-t-[100%]" />

      <div className="max-w-7xl mx-auto flex items-center justify-between">

        {/* LEFT TEXT */}
        <div className="max-w-lg">
          <h1 className="text-5xl font-semibold text-[#1d3557] leading-tight">
            We’re <span className="text-[#2a9df4] font-bold">determined</span> for
            <br />
            your <span className="font-bold">better life.</span>
          </h1>

          <p className="mt-4 text-gray-500">
            You can get the care you need 24/7 – be it online or in person.
            You will be treated by caring specialist doctors.
          </p>

          <button className="mt-6 bg-[#2a9df4] text-white px-6 py-3 rounded-full">
            Upload Retinal Scan
          </button>
        </div>

        {/* RIGHT IMAGE */}
        <div className="relative">
          <div className="w-[400px] h-[400px] rounded-full overflow-hidden border-8 border-white shadow-lg">
            <img
              src="/retina-placeholder.jpg"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

      </div>
    </div>
  );
}
