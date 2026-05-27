import React, { useState } from "react";

const JobDetails = ({ jobDetails, handleBack, image }) => {
  const [showDetails, setShowDetails] = useState(false);
  const [expandedHeight, setExpandedHeight] = useState("80px"); // Initial height

  const toggleDetails = () => {
    setShowDetails(!showDetails);
    setExpandedHeight(showDetails ? "80px" : "auto"); // Adjust height accordingly
  };

  return (
    <div className="w-[1400px] bg-white flex justify-between px-12 py-6 m-6 min-h-screen rounded-3xl">
      <div className="flex-col w-[450px] px-8 text-center justify-center border border-slate-500 h-[300px] rounded-xl text-lg">
        <div className="text-end mt-6">
          <pre>!دوست من</pre>
          <pre> اگر مایل هستید رزومه خود</pre>
          <pre>را جهت همکاری با ما</pre>
          <pre>ارسال کنید</pre>
        </div>
        <div>
          <button className="text-center text-white mt-12 w-[220px] bg-purple-120 h-[60px] rounded-2xl">
            ارسال رزومه
          </button>
        </div>
      </div>
      <div className="flex-col">
        <div className="border my-4 w-[800px]  text-end rounded-xl p-4 h-[170px] border-slate-500 ">
          <div>{jobDetails.title}</div>
          <div className="flex justify-between items-center">
            <div className="w-[400px] ">
              <div className="text-start w-[700px] flex items-center my-4 justify-around">
                <p className="border w-[120px] bg-purple-120 rounded-2xl p-2 text-white">
                  {jobDetails.name}
                </p>
                <p className="border w-[120px] bg-purple-120 rounded-2xl p-2 text-white">
                  {jobDetails.address}
                </p>
              </div>
              <div className="text-start w-[700px] flex justify-around">
                <p className="border w-[120px] bg-purple-120 rounded-2xl p-2 text-white">
                  {jobDetails.time}
                </p>
                <p className="border w-[120px] bg-purple-120 rounded-2xl p-2 text-white">
                  {jobDetails.advantages}
                </p>
              </div>
            </div>

            <div>
              <img
                src={process.env.PUBLIC_URL + image}
                alt="Company Logo"
                className="w-20 h-20 mr-4"
              />
            </div>
          </div>
        </div>
        <h1 className="text-end m-6 text-2xl font-semibold">درباره شرکت</h1>
        <div
          className={`border w-[800px] text-end rounded-xl p-4 border-slate-500 ${
            showDetails ? "min-h-fit" : "h-[170px]"
          }`}
        >
          <div className="text-start flex items-center my-2 justify-around">
            <p className="border w-[120px] bg-purple-120 rounded-2xl p-2 text-white">
              {jobDetails.name}
            </p>
            <p className="border w-[120px] bg-purple-120 rounded-2xl p-2 text-white">
              {jobDetails.address}
            </p>
          </div>
          <div className="text-start flex justify-around my-2">
            <p className="border w-[120px] bg-purple-120 rounded-2xl p-2 text-white">
              {jobDetails.time}
            </p>
            <p className="border w-[120px] bg-purple-120 rounded-2xl p-2 text-white">
              {jobDetails.advantages}
            </p>
          </div>
          <div className="text-center mt-4 flex-col items-center justify-center">
            <button
              className="text-blue-500 mb-3 hover:underline focus:outline-none"
              onClick={toggleDetails}
            >
              توضیحات بیشتر
            </button>
            {showDetails && (
              <div
                className="border text-center w-[700px] mx-auto rounded-xl p-4 border-slate-500"
                style={{ height: expandedHeight }} // Set dynamic height
              >
                <p>{jobDetails.desc}</p>
              </div>
            )}
          </div>
        </div>
        <h1 className="text-end m-6 text-2xl font-semibold">شرایط استخدام</h1>
        <div className="border my-4 w-[800px] text-end rounded-xl p-4 h-[170px] border-slate-500 ">
          <div>
            <div className="flex my-2 justify-around">
              <p className="border w-[320px] bg-purple-120 rounded-2xl p-2 text-white">
                {jobDetails.sex}
              </p>
              <h5 className="text-slate-500 text-2xl">جنسیت</h5>
            </div>
            <div className="flex my-2 justify-around">
              <p className="border w-[320px] bg-purple-120 rounded-2xl p-2 text-white">
                {jobDetails.education}
              </p>
              <h5 className="text-slate-500 text-2xl">تحصیلات</h5>
            </div>
            <div className="flex my-2 justify-around">
              <p className="border w-[320px] bg-purple-120 rounded-2xl p-2 text-white">
                {jobDetails.ability}
              </p>
              <h5 className="text-slate-500 text-2xl">مهارت</h5>
            </div>
          </div>
        </div>
        <h1 className="text-end m-6 text-2xl font-semibold">
          توضیحات بیشتر درباره شغل
        </h1>
        <div className="border text-center w-[700px] mx-auto rounded-xl p-4 border-slate-500 min-h-fit">
          <p>{jobDetails.jobdesc}</p>
        </div>
      </div>
    </div>
  );
};

export default JobDetails;
