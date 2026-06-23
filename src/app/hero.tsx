export default function (){
    return(
        <div className="bg-purple-300 min-h-screen w-full flex flex-col lg:flex-row items-center justify-center px-4 py-10">
        <div className="w-full lg:w-1/2">
          <h1 className="bg-blue-200 rounded-2xl w-fit px-4 py-1 mt-4 lg:mt-30 ml-0 lg:ml-10">
            Trusted Clinical care
          </h1>

          <p className="text-2xl sm:text-3xl lg:text-xl ml-0 lg:ml-10 mt-2">
            Your Health Delivered.
          </p>

          <p className="ml-0 lg:ml-10 mt-2 text-sm sm:text-base">
            Trusted pharmacy service at your doorstep.
          </p>

          <p className="ml-0 lg:ml-10 mt-2 text-sm sm:text-base">
            Get your prescription and healthcare issues handled by experts.
          </p>

          <input
            placeholder="search for tylenol"
            className="h-10 w-full max-w-xs sm:max-w-sm bg-white ml-0 lg:ml-10 rounded-4xl mt-3 px-4"
          >
          </input>

          <div className="flex flex-wrap justify-start lg:justify-center items-center mt-5 gap-2">
            <div className="h-10 w-10 rounded-full bg-black border-2 border-white">
            </div>

            <div className="h-10 w-10 rounded-full bg-black border-2 border-white">
            </div>

            <div className="h-10 w-10 rounded-full bg-black border-2 border-white">
            </div>

            <p className="text-sm sm:text-base">
              500+ Expert Phrmacists online
            </p>
          </div>
        </div>

        <div className="h-60 w-60 sm:h-72 sm:w-72 lg:h-80 lg:w-80 bg-black mt-10 lg:mt-10 lg:ml-40 rounded-4xl">
        </div>

        </div>
    )
}