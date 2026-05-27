import { CiSearch } from "react-icons/ci";
import { CiLocationOn } from "react-icons/ci";
import { useState } from "react";
import cities from "../Models/cities.json";
import job from "../Models/jobData.json";
import image1 from "../Images/images.png";
import JobDetails from "./JobDetails"; // Import the new component

console.log("test");

const JobOpportunities = () => {
  const imagesMap = image1;
  const [selectedCity, setSelectedCity] = useState(""); // State to hold the selected city
  const [searchQuery, setSearchQuery] = useState(""); // State to hold the search query
  const [selectedTypes, setSelectedType] = useState(""); // State to hold the selected job type
  const [showJobDetails, setShowJobDetails] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);

  const handleCityChange = (event) => {
    setSelectedCity(event.target.value); // Update the selected city when dropdown changes
  };

  const handleSearch = (event) => {
    setSearchQuery(event.target.value); // Update the search query when input changes
  };

  const handleTypeChange = (event) => {
    const type = event.target.value;
    const isChecked = event.target.checked;

    if (isChecked) {
      setSelectedType([...selectedTypes, type]); // Add the checked type to selected types
    } else {
      setSelectedType(
        selectedTypes.filter((selectedType) => selectedType !== type)
      ); // Remove the unchecked type from selected types
    }
  };

  const filteredJobs = job.filter((jobItem) => {
    const cityMatch = !selectedCity || jobItem.address === selectedCity;
    const searchMatch =
      jobItem.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      jobItem.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      jobItem.address.toLowerCase().includes(searchQuery.toLowerCase());
    const typeMatch =
      selectedTypes.length === 0 || selectedTypes.includes(jobItem.type); // Check if selectedTypes array includes jobItem.type
    return cityMatch && searchMatch && typeMatch;
  });
  const jobTypes = [...new Set(job.map((jobItem) => jobItem.type))]; // Get unique job types

  // Filter jobs based on selected city or show all jobs if no city selected

  const handleSendResume = (title) => {
    const selectedJobDetails = job.find((jobItem) => jobItem.title === title);
    setSelectedJob(selectedJobDetails);
    setShowJobDetails(true);
  };

  const handleBack = () => {
    setShowJobDetails(false);
    setSelectedJob(null);
  };

  if (showJobDetails && selectedJob) {
    return (
      <JobDetails
        jobDetails={selectedJob}
        image={image1}
        handleBack={handleBack}
      />
    );
  }

  return (
    
    <div className="w-[1400px] bg-white px-12 py-6 m-6 min-h-screen rounded-3xl">
      <h1 className="text-black text-2xl font-semibold text-end ">
        فرصت های شغلی
      </h1>
      <div className="flex justify-end items-center">
        <div className="text-xl border border-slate-500 bg-purple-120 text-center  text-black rounded-xl  w-[170px] h-[60px] mr-60">
          <select
            name="filter"
            className="border-none my-4 outline-none  text-md w-[150px] text-center mx-auto bg-purple-120 "
            id="filter"
          >
            <option value="filter">فیلتر کردن</option>
            <option value="newest">جدیدترین</option>
            <option value="oldest">قدیمی ترین</option>
          </select>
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
        <div className="w-[400px] m-4 ">
          <form action="" className="border  border-blue-400 rounded-full">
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
      </div>
      <div className="flex justify-around">
        <div className="mt-10">
          <h1 className="text-end text-2xl">گروه های شغلی</h1>
          <div className="flex justify-end mt-4 w-[400px] h-[250px] border border-blue-700 rounded-3xl p-6">
            {jobTypes.map((type, index) => (
              <label key={index} className="mr-4">
                <input
                  type="checkbox"
                  value={type}
                  checked={selectedTypes.includes(type)}
                  onChange={handleTypeChange}
                />
                {type}
              </label>
            ))}
          </div>
        </div>
        <div>
          <ul className="text-end w-[450px] mr-12">
            {filteredJobs.map((jobItem, index) => (
              <li
                key={index}
                className="border  rounded-2xl border-blue-800 p-4 my-4"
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
                <div className="text-center">
                  <button
                    className="rounded-xl text-center text-white h-[40px] border w-[120px] bg-purple-120 "
                    onClick={() => handleSendResume(jobItem.title)}
                  >
                    ارسال رزومه
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default JobOpportunities;
