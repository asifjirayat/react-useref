const App = () => {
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
            Component Rendered: <span className="text-2xl">0</span> times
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
              type="text"
              placeholder="Enter first name"
              className="w-full px-4 py-3 border-gray-300 rounded-lg outline-1 outline-gray-200 focus:border-blue-500 focus:outline-none transition"
            />
          </div>
          {/* Last name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Last Name
            </label>
            <input
              type="text"
              placeholder="Enter last name"
              className="w-full px-4 py-3 border-gray-300 rounded-lg outline-1 outline-gray-200 focus:border-blue-500 focus:outline-none transition"
            />
          </div>
          {/* Email input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              placeholder="Enter email"
              className="w-full px-4 py-3 border-gray-300 rounded-lg outline-1 outline-gray-200 focus:border-blue-500 focus:outline-none transition"
            />
          </div>
        </div>

        {/* Focus control buttons */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <button className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg transition text-sm cursor-pointer">
            Focus First Name
          </button>
          <button className="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded-lg transition text-sm cursor-pointer">
            Focus Last Name
          </button>
          <button className="bg-purple-500 hover:bg-purple-600 text-white font-semibold py-2 px-4 rounded-lg transition text-sm cursor-pointer">
            Focus Email
          </button>
        </div>

        {/* Display values */}
        <div className="bg-gray-50 rounded-lg p-4">
          <h3 className="text-sm font-semibold text-gray-700 mb-2">
            Current Values:
          </h3>
          <div className="space-y-1 text-sm text-gray-600">
            <p>
              First Name: <span className="font-medium">-</span>
            </p>
            <p>
              Last Name: <span className="font-medium">-</span>
            </p>
            <p>
              Email: <span className="font-medium">-</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
