import { useEffect, useRef, useState } from "react";

const App = () => {
  const firstNameRef = useRef(null);
  const lastNameRef = useRef(null);
  const emailRef = useRef(null);

  const renderCountRef = useRef(0);

  const [displayValues, setDisplayValues] = useState({
    firstName: "-",
    lastName: "-",
    email: "-",
  });

  useEffect(() => {
    renderCountRef.current = renderCountRef.current + 1;
  });

  const focusFirstName = () => {
    firstNameRef.current.focus();
  };

  const focusLastName = () => {
    lastNameRef.current.focus();
  };

  const focusEmail = () => {
    emailRef.current.focus();
  };

  const handleShowValues = () => {
    setDisplayValues({
      firstName: firstNameRef.current.value || "_",
      lastName: lastNameRef.current.value || "_",
      email: emailRef.current.value || "_",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 to-cyan-800 flex justify-center items-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-lg">
        <h1 className="text-3xl font-bold text-center text-slate-800 mb-2">
          Input Focus Manager
        </h1>
        <p className="text-center text-gray-600 mb-6 text-sm">
          Using useRef for DOM manipulation
        </p>

        {/* Render counter */}
        <div className="bg-purple-100 rounded-lg p-4 mb-6 text-center">
          <span className="text-sm font-semibold text-purple-700">
            Component Rendered:{" "}
            <span className="text-2xl">{renderCountRef.current}</span> times
          </span>
        </div>

        {/* Input fields section */}
        <div className="space-y-4 mb-6">
          {/* First name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              First Name
            </label>
            <input
              ref={firstNameRef}
              type="text"
              placeholder="Enter first name"
              className="w-full px-4 py-3 border-gray-300 rounded-lg outline-1 outline-gray-200 focus:border focus:border-blue-500 focus:outline-none transition"
            />
          </div>
          {/* Last name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Last Name
            </label>
            <input
              ref={lastNameRef}
              type="text"
              placeholder="Enter last name"
              className="w-full px-4 py-3 border-gray-300 rounded-lg outline-1 outline-gray-200 focus:border focus:border-blue-500 focus:outline-none transition"
            />
          </div>
          {/* Email input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              ref={emailRef}
              type="email"
              placeholder="Enter email"
              className="w-full px-4 py-3 border-gray-300 rounded-lg outline-1 outline-gray-200 focus:border focus:border-blue-500 focus:outline-none transition"
            />
          </div>
        </div>

        {/* Focus control buttons */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <button
            onClick={focusFirstName}
            className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg transition text-sm cursor-pointer"
          >
            Focus First Name
          </button>
          <button
            onClick={focusLastName}
            className="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded-lg transition text-sm cursor-pointer"
          >
            Focus Last Name
          </button>
          <button
            onClick={focusEmail}
            className="bg-purple-500 hover:bg-purple-600 text-white font-semibold py-2 px-4 rounded-lg transition text-sm cursor-pointer"
          >
            Focus Email
          </button>
        </div>

        <button
          onClick={handleShowValues}
          className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded-lg transition mb-6 cursor-pointer"
        >
          Show Current Values
        </button>
        {/* Display values */}
        <div className="bg-gray-50 rounded-lg p-4">
          <h3 className="text-sm font-semibold text-gray-700 mb-2">
            Current Values:
          </h3>
          <div className="space-y-1 text-sm text-gray-600">
            <p>
              First Name:{" "}
              <span className="font-medium">{displayValues.firstName}</span>
            </p>
            <p>
              Last Name:{" "}
              <span className="font-medium">{displayValues.lastName}</span>
            </p>
            <p>
              Email: <span className="font-medium">{displayValues.email}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
