export default function () {
    return(
        <div className="bg-purple-200 mt-20 w-full py-10">
      <h1 className="ml-5 text-2xl sm:text-3xl md:text-4xl pt-10">
        Featured Medications
      </h1>

      <p className="ml-5 text-sm md:text-md mt-2">
        Clinically verified health essentials.
      </p>

      <div className="flex flex-wrap justify-center lg:justify-start gap-6 px-4">
        
      <div className="h-auto w-full sm:w-70 bg-white rounded-4xl mt-10 lg:ml-10 overflow-hidden">
        <img
          src={"https://th.bing.com/th/id/OIP.iaW10Q_dZLWOGgCZRYVjbgHaEo?w=262&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3"}
          className="h-56 sm:h-70 w-full rounded-t-4xl object-cover"
        ></img>

        <p className="ml-5 mt-3">Vitamins</p>
        <p className="ml-5">Daily multi-vitamin complex</p>
        <p className="text-blue-600 text-xl ml-5 mb-5">$2.44</p>
      </div>

      <div className="h-auto w-full sm:w-70 bg-white rounded-4xl mt-10 lg:ml-30 overflow-hidden">
        <img
          src={"https://th.bing.com/th/id/OIP.iaW10Q_dZLWOGgCZRYVjbgHaEo?w=262&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3"}
          className="h-56 sm:h-70 w-full rounded-t-4xl object-cover"
        ></img>

        <p className="ml-5 mt-3">Vitamins</p>
        <p className="ml-5">Daily multi-vitamin complex</p>
        <p className="text-blue-600 text-xl ml-5 mb-5">$2.44</p>
      </div>

      <div className="h-auto w-full sm:w-70 bg-white rounded-4xl mt-10 lg:ml-30 overflow-hidden">
        <img
          src={"https://th.bing.com/th/id/OIP.iaW10Q_dZLWOGgCZRYVjbgHaEo?w=262&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3"}
          className="h-56 sm:h-70 w-full rounded-t-4xl object-cover"
        ></img>

        <p className="ml-5 mt-3">Vitamins</p>
        <p className="ml-5">Daily multi-vitamin complex</p>
        <p className="text-blue-600 text-xl ml-5 mb-5">$2.44</p>
      </div>

      </div>
    </div>
    )
}