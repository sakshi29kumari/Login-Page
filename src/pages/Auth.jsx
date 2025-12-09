import React from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const Auth = () => {
    const [showPassword, setShowPassword] = React.useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = React.useState(false);
    const [loginMode, setLoginMode] = React.useState(true);
    const [firstName, setFirstName] = React.useState("");
    const [lastName, setLastName] = React.useState("");
    const [email, setEmail] = React.useState("");
    const [password, setPassword] = React.useState("");
    const [confirmPassword, setConfirmPassword] = React.useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
    };

    const resetFields = () => {
        setFirstName("");
        setLastName("");
        setEmail("");
        setPassword("");
        setConfirmPassword("");
        setShowPassword(false);
        setShowConfirmPassword(false);
    };

    const toggleMode = () => {
        setLoginMode((prev) => !prev);
        resetFields();
    };

    const openSignUp = () => {
        setLoginMode(false);
        resetFields();
    };

    return (
        <div className="flex items-center bg-white min-h-screen">
            <div className="container mx-auto px-6 py-6">
                <div className="flex flex-col lg:flex-row rounded-xl shadow-xl overflow-hidden">
                    {/* Left Section */}
                    <div className="w-full lg:w-1/2 p-12">
                        <div className="flex flex-col">
                            <h3 className="text-3xl font-bold text-gray-700 mb-2">
                                {loginMode
                                ? "Welcome Back To Shree Press"
                                : "Create Your Account"}
                            </h3>
                            <p className="text-gray-600">
                                {loginMode
                                ? "Please login to your account"
                                : "Please fill in the details to create an account"}
                            </p>
                        </div>

            {/* Social Buttons */}
            <div className="grid grid-cols-2 gap-6 mt-6">
                <button
                    type="button"
                    className="flex items-center justify-center gap-2 py-2 border border-gray-300 rounded"
                >
                    <img className="w-4" src="./google.jpg" alt="Google" />
                    Google
                </button>
                <button
                    type="button"
                    className="flex items-center justify-center gap-2 py-2 border border-gray-300 rounded"
                >
                    <img className="w-4" src="./facebook.avif" alt="Facebook" />
                    Facebook
                </button>
            </div>

            {/* line */}
            <div className="flex items-center my-6">
                <div className="grow h-px bg-gray-300" />
                <span className="mx-4 text-gray-500">OR</span>
                <div className="grow h-px bg-gray-300" />
            </div>

            {/* Authentication Form */}
            <form onSubmit={handleSubmit}>
              {/* First Name Field and Last Name Field */}
                {!loginMode && (
                    <div className="grid grid-cols-2 gap-4">
                    <div className="mb-4">
                    <label
                        className="block text-gray-700 mb-2"
                        htmlFor="firstName"
                    >
                        First Name
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded outline-none placeholder:text-sm placeholder:text-gray-600"
                      placeholder="Enter your first name"
                      required
                    />
                  </div>
                  <div className="mb-4">
                    <label
                      className="block text-gray-700 mb-2"
                      htmlFor="lastName"
                    >
                      Last Name
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded outline-none placeholder:text-sm placeholder:text-gray-600"
                      placeholder="Enter your last name"
                      required
                    />
                  </div>
                </div>
              )}

              {/* Email Field */}
              <div className="mb-4 mt-6">
                <label className="block text-gray-700 mb-2" htmlFor="email">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded outline-none placeholder:text-sm placeholder:text-gray-600"
                  placeholder="Enter your email"
                  required
                />
              </div>

              {/* Password Field */}
              <div className="mb-4 mt-6 relative">
                <label className="block text-gray-700 mb-2" htmlFor="password">
                  Password
                </label>
                <div>
                  <input
                    type={showPassword ? "text" : "password"}
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded outline-none placeholder:text-sm placeholder:text-gray-600"
                    placeholder="Enter your password"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-9 text-gray-600 hover:text-gray-800 cursor-pointer m-2"
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
              </div>

              {/* Confirm Password */}
              <div className="mb-4 mt-6 relative">
                <label
                  className="block text-gray-700 mb-2"
                  htmlFor="confirmPassword"
                >
                  Confirm Password
                </label>
                <div>
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    id="confirmPassword"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded outline-none placeholder:text-sm placeholder:text-gray-600"
                    placeholder="Confirm your password"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-9 text-gray-600 hover:text-gray-800 cursor-pointer m-2"
                  >
                    {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
              </div>

              {/* Remember Me */}
              {loginMode && (
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <input className="w-4 h-4" type="checkbox" id="remember" />
                    <span className="text-sm text-gray-700 font-semibold">
                      Remember Me
                    </span>
                  </div>
                  <a
                    href="#"
                    className="text-amber-600 text-sm font-semibold hover:underline"
                  >
                    Forgot Password
                  </a>
                </div>
              )}

              {/* Submit Button */}
              <div className="mt-6 mb-2">
                <button
                  type="submit"
                  className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-2 rounded cursor-pointer"
                >
                  {loginMode ? "Login" : "Sign Up"}
                </button>
              </div>
              <p className="text-sm text-center text-gray-600">
                {loginMode
                  ? "Don't have an account?"
                  : "Already have an account?"}
                <span
                  onClick={toggleMode}
                  className="text-amber-600 hover:underline ml-2 cursor-pointer"
                >
                  {loginMode ? "Sign Up" : "Login"}
                </span>
              </p>
            </form>
          </div>

          {/* Right Section */}
          <div
            className="relative w-full lg:w-1/2 bg-center bg-cover flex items-center justify-center text-white"
            style={{ backgroundImage: "url('./bg.jpg')" }}
          >
            <div className="absolute inset-0 bg-black opacity-40"></div>
            <div className="relative z-10 text-center px-6">
              <h3 className="text-3xl font-bold">
                Login your account and explore it.
              </h3>
              <p className="max-w-sm mx-auto">
                Login your account to access all features and stay connected.
              </p>
              <button
                type="button"
                onClick={openSignUp}
                className="mt-6 px-6 py-2 border-2 border-white rounded cursor-pointer font-bold"
              >
                Create Account
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;
