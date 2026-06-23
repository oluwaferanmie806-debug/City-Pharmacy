export default function (){
    return(
        <div>
            <div className="min-h-[500px] w-full px-4">
      <h1 className="text-2xl sm:text-3xl md:text-4xl text-center mt-10">
        Shop By Category
      </h1>

      <p className="text-sm md:text-md mt-6 text-center">
        Find exactly what you need with our organised health center.
      </p>

      <div className="flex flex-wrap justify-center gap-4 mt-10">
        <button className="rounded-full bg-gray-400 h-24 w-24 sm:h-30 sm:w-30 flex flex-col items-center justify-center">
          <img
            src={"https://img.icons8.com/?size=100&id=3730&format=png"}
            className="h-8 w-8 sm:h-10 sm:w-10"
          ></img>
          <p className="text-xs sm:text-sm">Prescriptions</p>
        </button>

        <button className="rounded-full bg-gray-400 h-24 w-24 sm:h-30 sm:w-30 flex flex-col items-center justify-center">
          <img
            src={"https://img.icons8.com/?size=100&id=3730&format=png"}
            className="h-8 w-8 sm:h-10 sm:w-10"
          ></img>
          <p className="text-xs sm:text-sm">OTC</p>
        </button>

        <button className="rounded-full bg-gray-400 h-24 w-24 sm:h-30 sm:w-30 flex flex-col items-center justify-center">
          <img
            src={"https://img.icons8.com/?size=100&id=3730&format=png"}
            className="h-8 w-8 sm:h-10 sm:w-10"
          ></img>
          <p className="text-xs sm:text-sm">Personal care</p>
        </button>

        <button className="rounded-full bg-gray-400 h-24 w-24 sm:h-30 sm:w-30 flex flex-col items-center justify-center">
          <img
            src={"https://img.icons8.com/?size=100&id=3730&format=png"}
            className="h-8 w-8 sm:h-10 sm:w-10"
          ></img>
          <p className="text-xs sm:text-sm">Baby&child</p>
        </button>
      </div>
    </div>

    {/* iuytrertyuioiuytrertyui */}

    <div className="min-h-[400px] w-full lg:w-[95%] rounded-4xl bg-gray-600 flex flex-col lg:flex-row mx-auto px-6 py-8">
      <div className="flex-1">
        <p className="mt-5 lg:mt-35 text-xl md:text-2xl text-white">
          Get your online prescriptions in a minute.
        </p>

        <p className="text-sm md:text-md mt-5 text-white">
          Fast, secure and clinical-grade verification for your recurring medications.
        </p>

        <button className="bg-green-400 rounded-2xl h-10 w-30 mt-5">
          Get Started Now
        </button>
      </div>

      <div className="flex justify-center items-center mt-8 lg:mt-0 flex-1">
        <img
          src={"https://th.bing.com/th/id/OIP.jK-Ax7pQc01uQkltkyUbOwHaHa?w=163&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3"}
          className="h-60 w-60 sm:h-80 sm:w-80 lg:h-100 lg:w-100 lg:ml-20"
        ></img>
      </div>
    </div>
        </div>
    )
}