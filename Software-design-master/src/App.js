import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import JobDetails from "./components/JobDetails";
import JobOpportunities from "./components/JobOpportunities";
import CompanyInf from './components/CompanyInf';
import ChangePass from './components/ChangePass';
import ForgetPass from './components/ForgetPass';
import Login from './components/Login';
import Home from './components/home'
import SignUp from './components/SignUp'
import Advertisement from './components/Advertisement'
import CV from './components/CV';
import Profile from './components/Profile';

const NotFound = () => (
    <div className="text-center mx-auto my-80 min-h-fit">
        <h2>Page not found</h2>
    </div>
);

const App = () => {
    return (
        <Router>
            <Routes>
                <Route path="/job-details" element={<JobDetails />} />
                <Route path="/job-opportunities" element={<JobOpportunities />} />
                <Route path="/company-information" element={<CompanyInf />} />
                <Route path="/change-password" element={<ChangePass />} />
                <Route path="/forget-password" element={<ForgetPass />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<SignUp />} />
                <Route path="/advertisement" element={<Advertisement />} />
                {/* Catch-all route for pages not found */}
                <Route path="/cv" element={<CV />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/" element={<Home />}></Route>
                <Route path="*" element={<NotFound />} />
            </Routes>
        </Router>
    );
}

export default App;
