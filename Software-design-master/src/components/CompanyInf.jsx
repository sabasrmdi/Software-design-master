import React, { useState, useRef } from "react";

const CompanyInf = () => {
  const [formData, setFormData] = useState({
    address: "",
    logo: null,
    companyName: "",
    website: "",
    phoneNumber: "",
    activityField: "",
    aboutCompany: "",
  });

  const [errors, setErrors] = useState({});
  const formRef = useRef(null);

  const validateWebsite = (website) => {
    // Basic validation for website URL
    const websitePattern =
      /^(http(s)?:\/\/)?(www\.)?[a-zA-Z0-9-_\.]+\.[a-zA-Z]{2,5}(\.[a-zA-Z]{2,5})?$/;
    return websitePattern.test(website);
  };

  const validateIranianPhoneNumber = (phoneNumber) => {
    const phonePattern = /^(\+98|0)?9\d{9}$/;
    return phonePattern.test(phoneNumber);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let formValid = true;
    const newErrors = {};

    if (formData.address.trim() === "") {
      newErrors.address = "آدرس شرکت الزامی است";
      formValid = false;
    }

    if (formData.logo === null) {
      newErrors.logo = "لطفا فایل لوگو شرکت را انتخاب کنید";
      formValid = false;
    }

    if (!/^[آ-ی ]+$/.test(formData.companyName)) {
      newErrors.companyName = "نام شرکت باید فارسی باشد";
      formValid = false;
    }

    if (!validateWebsite(formData.website)) {
      newErrors.website = "لطفا یک آدرس وب سایت معتبر وارد کنید";
      formValid = false;
    }

    if (!validateIranianPhoneNumber(formData.phoneNumber)) {
      newErrors.phoneNumber = "لطفا یک شماره تلفن ایرانی معتبر وارد کنید";
      formValid = false;
    }

    if (formData.activityField.trim() === "") {
      newErrors.activityField = "فیلد فعالیت شرکت نمی‌تواند خالی باشد";
      formValid = false;
    }

    if (formValid) {
      console.log("Form is valid. Data:", formData);
      formRef.current.reset(); // Reset the form
      setFormData({
        address: "",
        logo: null,
        companyName: "",
        website: "",
        phoneNumber: "",
        activityField: "",
        aboutCompany: "",
      });
    } else {
      setErrors(newErrors);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type } = e.target;

    if (type === "file") {
      setFormData({ ...formData, [name]: e.target.files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }

    setErrors({ ...errors, [name]: "" });
  };

  return (
    <div className="w-[1200px] h-[670px] mx-auto bg-white rounded-[50px] p-2 mt-8">
      <div className="text-end mt-12 mr-8  text-2xl font-semibold">تکمیل اطلاعات شرکت</div>
      <form onSubmit={handleSubmit} ref={formRef}>
        <div className="p-1">
          <div className="flex justify-between">
            <div className="text-end m-8">
              <label className="m-4 text-slate-500" htmlFor="">
                آدرس شرکت
              </label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                className="w-[280px] border-slate-400 border text-end text-black p-2 mt-4 bg-neutral-200 h-[60px] rounded-md"
              />
              {errors.address && (
                <div className="text-red-500">{errors.address}</div>
              )}
            </div>
            <div className="text-end mx-4 my-8">
              <label className="text-slate-400" htmlFor="upload-img">
                لگو شرکت
              </label>
              <input
                type="file"
                name="logo"
                onChange={handleInputChange}
                className="w-[280px] border-slate-400 border p-2 text-end text-black mt-4 bg-neutral-200 h-[60px] rounded-md"
              />
              {errors.logo && <div className="text-red-500">{errors.logo}</div>}
            </div>
            <div className="text-end m-8">
              <label className="m-4 text-slate-400" htmlFor="">
                نام شرکت
              </label>
              <input
                type="text"
                name="companyName"
                value={formData.companyName}
                onChange={handleInputChange}
                className="w-[280px] border-slate-400 border mt-4 p-2 bg-neutral-200 h-[60px] rounded-md text-end text-black"
              />
              {errors.companyName && (
                <div className="text-red-500">{errors.companyName}</div>
              )}
            </div>
          </div>
          <div className="flex justify-between">
            <div className="text-end m-8">
              <label className="m-4 text-slate-500" htmlFor="">
                وب سایت شرکت
              </label>
              <input
                type="text"
                name="website"
                value={formData.website}
                onChange={handleInputChange}
                className="w-[280px] border-slate-400 border text-start text-black p-2 mt-4 bg-neutral-200 h-[60px] rounded-md"
              />
              {errors.website && (
                <div className="text-red-500">{errors.website}</div>
              )}
            </div>
            <div className="text-end m-8">
              <label className="m-4 text-slate-500" htmlFor="">
                شماره تلفن
              </label>
              <input
                type="text"
                name="phoneNumber"
                value={formData.phoneNumber}
                onChange={handleInputChange}
                className="w-[280px] border-slate-400 border text-start  text-black p-2 mt-4 bg-neutral-200 h-[60px] rounded-md"
              />
              {errors.phoneNumber && (
                <div className="text-red-500">{errors.phoneNumber}</div>
              )}
            </div>
            <div className="text-end m-8">
              <label className="m-4 text-slate-400" htmlFor="">
                زمینه فعالیت شرکت
              </label>
              <input
                type="text"
                name="activityField"
                value={formData.activityField}
                onChange={handleInputChange}
                className="w-[280px] border-slate-400 border mt-4 p-2 bg-neutral-200 h-[60px] rounded-md text-end text-black"
              />
              {errors.activityField && (
                <div className="text-red-500">{errors.activityField}</div>
              )}
            </div>
          </div>
        </div>
        <div className="text-end mr-4">
          <label htmlFor="" className="text-start m-8 text-slate-400 ">
            درباره شرکت
          </label>
        </div>
        <div className="text-end flex justify-end mr-8">
          <textarea
            name=""
            id=""
            className="w-[1070px] border border-slate-400 rounded-2xl bg-neutral-200 h-[110px] my-4"
          ></textarea>
        </div>
        <div className="text-center">
          <button
            type="submit"
            className="bg-purple-120 mb-4 text-white mt-3  rounded-2xl  w-[190px] hover:border-blue-700 h-[50px]"
          >
            ثبت اطلاعات
          </button>
        </div>
      </form>
    </div>
  );
};

export default CompanyInf;
