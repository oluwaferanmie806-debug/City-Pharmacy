import Navbar from "./components/Navbar";

export default function Home() {
  // this is homepage
  return (
    <main className="min-h-screen w-full ">
      <Navbar />
      <div>
        <div className="bg-purple-300 h-100 w-full flex">
        <div>
          <h1 className="bg-blue-200 rounded-2xl w-45 pl-4 mt-30 ml-10">Trusted Clinical care</h1>
          <p className="text-xl ml-10 mt-2">Your Health Delivered.</p>
          <p className="ml-10 mt-2">Trusted pharmacy service at your doorstep.</p>
          <p className="ml-10 mt-2">Get your prescription and healthcare issues handled by experts.</p>
          <input placeholder="search for tylenol" className="h-10 w-50 bg-white ml-10 rounded-4xl mt-3">
          </input>
          <div className="flex justify-center items-center mt-5">
          <div className="h-10 w-10 rounded-full bg-black border-2 border-white">

          </div>
          <div className="h-10 w-10 rounded-full bg-black border-2 border-white">

          </div>
          <div className="h-10 w-10 rounded-full bg-black border-2 border-white">

          </div>
          <p>500+ Expert Phrmacists online</p>
          </div>
        </div>
        <div className="h-80 w-80 bg-black ml-40 mt-10 rounded-4xl">
          
        </div>
        </div>
    {/* kjyuiojkf766 */}
    <div className="h-80 w-full">
      <h1 className="ml-140 mt-10 text-4xl">Shop By Category</h1>
      <p className="ml-120 text-md mt-10">Find exactly what you need with our organised health center.</p>
      <div className="flex ml-70 mt-10">
        <button className="rounded-full bg-gray-400 h-30 w-30">
          <img src={"https://img.icons8.com/?size=100&id=3730&format=png"} className="h-10 w-10 ml-10"></img>
          <p>Prescriptions</p>
        </button>
        <button className="rounded-full bg-gray-400 h-30 w-30 ml-10">
          <img src={"https://img.icons8.com/?size=100&id=3730&format=png"} className="h-10 w-10 ml-10"></img>
          <p>OTC</p>
        </button>
        <button className="rounded-full bg-gray-400 h-30 w-30 ml-10">
          <img src={"https://img.icons8.com/?size=100&id=3730&format=png"} className="h-10 w-10 ml-10"></img>
          <p>Personal care</p>
        </button>
        <button className="rounded-full bg-gray-400 h-30 w-30 ml-10">
          <img src={"https://img.icons8.com/?size=100&id=3730&format=png"} className="h-10 w-10 ml-10"></img>
          <p>Baby&child</p>
        </button>
      </div>
    </div>
    {/* iuytrertyuioiuytrertyui */}
    <div className="h-100 w-340 rounded-4xl bg-gray-600 flex ml-5">
      <div>
        <p className="mt-35 ml-10 text-2xl text-white">Get your online prescriptions in a minute.</p>
        <p className="text-md ml-10 mt-5 text-white">Fast, secure and clinical-grade verification for your recurring medications.</p>
        <button className="bg-green-400 rounded-2xl h-10 w-30 ml-10 mt-5">Get Started Now</button>
      </div>
      <div>
        <img src={"https://th.bing.com/th/id/OIP.jK-Ax7pQc01uQkltkyUbOwHaHa?w=163&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3"} className="h-100 w-100 ml-60"></img>
      </div>
    </div>
    {/* ohugyftffyu7i7fp86 */}
    <div className="bg-purple-200 mt-20 w-full">
      <h1 className="ml-5 text-xl pt-10">Featured Medications</h1>
      <p className="ml-5 text-md">Clinically verified health essentials.</p>
      <div className="h-100 w-70 bg-white rounded-4xl ml-5 mt-10">
        <img src={"https://th.bing.com/th/id/OIP.iaW10Q_dZLWOGgCZRYVjbgHaEo?w=262&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3"} className="h-70 w-full rounded-4xl"></img>
        <p className="ml-5">Vitamins</p>
        <p className="ml-5">Daily multi-vitamin complex</p>
        <p className="text-blue-600 text-xl ml-5">$2.44</p>
      </div>
      <div className="h-100 w-70 bg-white rounded-4xl ml-5 mt-10">
        <img src={"https://th.bing.com/th/id/OIP.iaW10Q_dZLWOGgCZRYVjbgHaEo?w=262&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3"} className="h-70 w-full rounded-4xl"></img>
        <p className="ml-5">Vitamins</p>
        <p className="ml-5">Daily multi-vitamin complex</p>
        <p className="text-blue-600 text-xl ml-5">$2.44</p>
      </div>
      <div className="h-100 w-70 bg-white rounded-4xl ml-5 mt-10">
        <img src={"https://th.bing.com/th/id/OIP.iaW10Q_dZLWOGgCZRYVjbgHaEo?w=262&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3"} className="h-70 w-full rounded-4xl"></img>
        <p className="ml-5">Vitamins</p>
        <p className="ml-5">Daily multi-vitamin complex</p>
        <p className="text-blue-600 text-xl ml-5">$2.44</p>
      </div>
    </div>
      </div>
    </main>
  );
}
