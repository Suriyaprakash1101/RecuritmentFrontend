import React, { useState } from 'react'
import img from '../assets/signupCandidate_img.png'

const CandidateSignUpForm = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    retypePassword: "",
    graduationYear: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleFormData = (key, value) => {
    setForm(prev => ({ ...prev, [key]: value }));
    if (error) setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.password !== form.retypePassword) {
      setError("Passwords do not match. Please try again.");
      return;
    }
    
    setSuccess(true);
  };

  if (success) {
    return (
      <div className="flex justify-center items-center h-svh bg-gray-100">
        <div className="bg-white rounded-3xl p-10 text-center shadow-sm">
          <p className="text-2xl font-bold text-[#2563EB] mb-2">You're signed up!</p>
          <p className="text-gray-500">Welcome aboard, {form.name}.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex justify-center items-center min-h-svh bg-gray-100 px-4 py-8">
      <div className="flex flex-col sm:flex-row bg-white rounded-3xl overflow-hidden w-full max-w-3xl shadow-sm">

       
        <div className="hidden sm:flex items-center justify-center bg-blue-50 sm:w-1/2 self-stretch">
          <img
            src={img}
            alt="Candidate signing up illustration"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Form panel */}
        <div className="flex flex-col justify-center p-8 sm:p-10 w-full sm:w-1/2">
          <h1 className="text-center font-bold text-3xl mb-6 text-[#2563EB]">
            Sign Up
          </h1>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">

            {/* Name */}
            <div className="flex flex-col gap-1">
              <label htmlFor="name" className="text-sm font-medium text-gray-600">
                Full Name
              </label>
              <input
                id="name"
                type="text"
                placeholder="Enter your name"
                required
                value={form.name}
                onChange={(e) => handleFormData("name", e.target.value)}
                className="border-2 rounded-2xl p-2.5 bg-gray-100 focus:outline-none focus:border-blue-400 transition-colors"
              />
            </div>

            {/* Email */}
            <div className="flex flex-col gap-1">
              <label htmlFor="email" className="text-sm font-medium text-gray-600">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                placeholder="Enter your email"
                required
                value={form.email}
                onChange={(e) => handleFormData("email", e.target.value)}
                className="border-2 rounded-2xl p-2.5 bg-gray-100 focus:outline-none focus:border-blue-400 transition-colors"
              />
            </div>

            {/* Password */}
            <div className="flex flex-col gap-1">
              <label htmlFor="password" className="text-sm font-medium text-gray-600">
                Password
              </label>
              <input
                id="password"
                type="password"
                placeholder="Create a password"
                required
                value={form.password}
                onChange={(e) => handleFormData("password", e.target.value)}
                className="border-2 rounded-2xl p-2.5 bg-gray-100 focus:outline-none focus:border-blue-400 transition-colors"
              />
            </div>

            {/* Retype Password */}
            <div className="flex flex-col gap-1">
              <label htmlFor="retypePassword" className="text-sm font-medium text-gray-600">
                Confirm Password
              </label>
              <input
                id="retypePassword"
                type="password"
                placeholder="Retype your password"
                required
                value={form.retypePassword}
                onChange={(e) => handleFormData("retypePassword", e.target.value)}
                className={`border-2 rounded-2xl p-2.5 bg-gray-100 focus:outline-none transition-colors ${
                  error ? "border-red-400 focus:border-red-400" : "focus:border-blue-400"
                }`}
              />
              {error && (
                <p className="text-red-500 text-sm mt-1">{error}</p>
              )}
            </div>

            {/* Graduation Year */}
            <div className="flex flex-col gap-1">
              <label htmlFor="graduationYear" className="text-sm font-medium text-gray-600">
                Graduation Year
              </label>
              <input
                id="graduationYear"
                type="number"
                placeholder="e.g. 2025"
                required
                min="1980"
                max="2035"
                value={form.graduationYear}
                onChange={(e) => handleFormData("graduationYear", e.target.value)}
                className="border-2 rounded-2xl p-2.5 bg-gray-100 focus:outline-none focus:border-blue-400 transition-colors"
              />
            </div>

            <button
              type="submit"
              className="mt-2 border-2 border-[#FF5F15] rounded-3xl p-2.5 font-semibold hover:bg-[#FF5F15] hover:text-white active:scale-95 transition-all duration-150"
            >
              Sign Up
            </button>

          </form>
        </div>
      </div>
    </div>
  );
};

export default CandidateSignUpForm;