import img from "./../Images/image2.jpg";
import jobData from "./../Models/jobData.json";
import { useState } from "react";
import { CiSearch } from "react-icons/ci";
import cities from "../Models/cities.json";
import { CiLocationOn } from "react-icons/ci";
import userData from './../Models/userData.json';
const Home = () => {
  const [searchQuery, setSearchQuery] = useState(""); // State to hold the search query
  const [selectedCity, setSelectedCity] = useState(""); // State to hold the selected city

  const handleCityChange = (event) => {
    setSelectedCity(event.target.value); // Update the selected city when dropdown changes
  };

  const handleSearch = (event) => {
    setSearchQuery(event.target.value); // Update the search query when input changes
  };
  let user = localStorage.getItem("1");
  console.log(userData)
  if (user) {
    user = JSON.parse(user);
    console.log(user);
  }
  console.log(user);
  return (
    <div className="w-[1300px] my-10 mx-auto">
      <div className="flex bg-purple-120 justify-around items-center rounded-t-3xl">
        <div className="flex justify-center p-4">
          <div className="mx-8">
            <button className="bg-white text-black text-lg items-center text-center mx-auto w-16 h-16 px-4 py-4 rounded-full">
              <h1 className="text-center items-center mx-auto">
                <img
                  className="w-12"
                  src={user ? process.env.PUBLIC_URL + user.logo : "لگو"}
                  alt="Hello"
                />
              </h1>
            </button>
          </div>
          <div className="mx-8">
            <button className="bg-white text-black text-lg text-center w-fit px-6 py-2 rounded-2xl">
              {" "}
              <a href="/login">{user ? user.name : "ورود/ثبت نام"}</a>
            </button>
          </div>
        </div>
        <div className="flex justify-center p-4">
          <div className="mx-8">
            <button className="bg-white text-black text-lg text-center w-fit px-6 py-2 rounded-2xl">
              خانه
            </button>{" "}
          </div>
          <div className="mx-8">
            <button className="bg-white text-black text-lg text-center w-fit px-6 py-2 rounded-2xl">
              ثبت آگهی استخدام
            </button>{" "}
          </div>
          <div className="mx-8">
            <button className="bg-white text-black text-lg text-center w-fit px-6 py-2 rounded-2xl">
              {" "}
              بخش کارجویان
            </button>
          </div>
        </div>
      </div>
      <div className="flex-col h-fit bg-white">
        <div className="flex justify-between bg-white h-fit">
          <div className="items-center text-center border h-fit w-400px rounded-b-2xl">
            <div className="border border-black p-4 ">
              {user ? user.name : "نام"}
            </div>
            <div className="border border-black p-4 ">جزییات حساب کاربری</div>
            <div className="border border-black p-4 ">ثبت آگهی استخدام</div>
            <div className="border border-black p-4  rounded-b-2xl">
              <button
                onClick={() => {
                  localStorage.removeItem("1");
                }}
              >
                <a href="/login">خروج از حساب</a>
              </button>
            </div>
          </div>
          {user && user.type == "employer" ? (
            <div>
              <div className="w-[400px] m-4 ">
                <form
                  action=""
                  className="border  border-blue-400 rounded-full"
                >
                  <div className="flex items-center justify-end">
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={handleSearch}
                      placeholder="جستجوی فرصت شغلی یا نام شرکت"
                      className="outline-none text-md w-[290px] m-4 border-none text-end " // Additional styles as needed
                    />
                    <button>
                      <CiSearch className="mr-4 text-2xl font-bold" />
                    </button>
                  </div>
                </form>
              </div>
              <div className="m-8 text-xl h-[60px] flex justify-around items-center border border-slate-500 text-black rounded-full text-end w-[280px]">
                <select
                  onChange={handleCityChange}
                  defaultValue="شهر"
                  className="border-none  outline-none text-md w-[150px] text-start mr-1"
                >
                  <option className="mr-1" value="" disabled>
                    شهر
                  </option>
                  {cities.map((city, index) => (
                    <option value={city.slug} key={index}>
                      {city.title}
                    </option>
                  ))}
                </select>
                <CiLocationOn className="text-blue-800" />
              </div>
            </div>
          ) : (
            <nav></nav>
          )}
          <div className="mt-0">
            <img className="h-96 mx-auto" src={img} alt="image" />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 mt-8">
          {jobData.map((jobItem, index) => (
            <div
              key={index}
              className="border mx-8  rounded-2xl border-blue-800 p-4 my-4"
            >
              <h3>{jobItem.title}</h3>
              <div className="flex items-center justify-between">
                <div className="p-4">
                  <p>{jobItem.name}</p>
                  <p>{jobItem.address}</p>
                </div>

                <img
                  src={process.env.PUBLIC_URL + jobItem.logo}
                  alt="Company Logo"
                  className="w-20 h-20 mr-4"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
