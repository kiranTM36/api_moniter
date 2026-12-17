const Analyze = () => {
  return (
    <div>
      <div className="h-[50vh] flex justify-between gap-5">
        <div className="bg-white w-2/3 h-full border border-[#E2E4EC] shadow rounded-2xl"></div>

        <div className="w-1/3 flex justify-center flex-col gap-4">
          <div className="h-1/2 w-full bg-white border border-[#E2E4EC] shadow rounded-2xl"></div>
          <div className="h-1/2 w-full bg-white border border-[#E2E4EC] shadow rounded-2xl"></div>
        </div>

      </div>

      <div className="h-[70vh] mt-7 flex justify-between items-center gap-5">
        <div className="h-full w-1/3 bg-white border border-[#E2E4EC] shadow rounded-2xl"></div>
        <div className="h-full w-2/3 bg-white border border-[#E2E4EC] shadow rounded-2xl"></div>
      </div>
    </div>
  )
}

export default Analyze