import { useState } from 'react';
import './App.css';

function App() {
  const [salary, setSalary] = useState('');
  const [educationCost, setEducationCost] = useState('');
  const [profession, setProfession] = useState('');
  const [carOwned, setCarOwned] = useState(false);
  const [homeOwned, setHomeOwned] = useState(false);
  const [maritalStatus, setMaritalStatus] = useState('Single');
  const [dahej, setDahej] = useState(null);

  const calculateDahej = () => {
    let base = (Number(salary) || 0) * 12 + (Number(educationCost) || 0);
    let bonus = 0;

    // Bonus based on profession
    if (profession === 'IAS' || profession === 'Doctor') bonus += 500000;
    if (carOwned) bonus += 200000;
    if (homeOwned) bonus += 300000;

    // Penalty based on marital status
    if (maritalStatus === 'Married') bonus -= 200000;
    else if (maritalStatus === 'Divorced') bonus -= 300000;

    const total = base + bonus;
    setDahej(total > 0 ? total : 0); // ensure not negative
  };

  return (
    <>
      {/* Logo */}
      <div className="flex justify-center items-center mt-4">
        <img
          src="https://dynamic.design.com/asset/logo/45d1e79e-489e-4160-9837-60d5a7c0fff3/logo-search-grid-1x?logoTemplateVersion=1&v=638765957054130000&text=dahej.com&colorpalette=blue"
          alt="logo"
          className="w-32 h-auto"
        />
      </div>

      {/* Title */}
      <h1 className="mt-5 py-4 text-4xl font-extrabold animate-text bg-gradient-to-r from-yellow-400 via-red-500 to-pink-500 bg-clip-text text-transparent text-center">
        Dahej Calculator
      </h1>
      <h3 className="text-center font-bold text-lg">
        How Much Dowry Should You Ask For?
      </h3>

      {/* Layout */}
      <div className="flex flex-col md:flex-row gap-6 p-6 mt-6">

        {/* Left: Form */}
        <div className="w-full md:w-1/2 bg-white p-6 rounded-lg shadow-md">

          {/* Profession */}
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">Profession</label>
            <select
              className="w-full border rounded px-3 py-2"
              onChange={(e) => setProfession(e.target.value)}
            >
              <option value="">Select your profession</option>
              <option value="Engineer">Engineer</option>
              <option value="Doctor">Doctor</option>
              <option value="IAS">IAS</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {/* Monthly Salary */}
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">Monthly Salary (₹)</label>
            <input
              type="number"
              className="w-full border rounded px-3 py-2"
              placeholder="Enter your monthly salary"
              onChange={(e) => setSalary(e.target.value)}
            />
          </div>

          {/* Education Expenses */}
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">Education Expenses (₹)</label>
            <input
              type="number"
              className="w-full border rounded px-3 py-2"
              placeholder="Enter your education expenses"
              onChange={(e) => setEducationCost(e.target.value)}
            />
          </div>

          {/* Marital Status */}
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">Marital Status</label>
            <div className="flex space-x-4">
              {['Single', 'Married', 'Divorced'].map((status) => (
                <label className="flex items-center" key={status}>
                  <input
                    type="radio"
                    name="maritalStatus"
                    value={status}
                    checked={maritalStatus === status}
                    onChange={() => setMaritalStatus(status)}
                    className="mr-2"
                  />
                  {status}
                </label>
              ))}
            </div>
          </div>

          {/* Home Ownership */}
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">Home Ownership</label>
            <div className="flex space-x-4">
              <label className="flex items-center">
                <input
                  type="radio"
                  name="home"
                  onChange={() => setHomeOwned(true)}
                  className="mr-2"
                />
                Owned
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  name="home"
                  onChange={() => setHomeOwned(false)}
                  className="mr-2"
                  defaultChecked
                />
                Rented
              </label>
            </div>
          </div>

          {/* Car Ownership */}
          <div className="mb-6">
            <label className="block text-sm font-medium mb-1">Car Ownership</label>
            <div className="flex space-x-4">
              <label className="flex items-center">
                <input
                  type="radio"
                  name="car"
                  onChange={() => setCarOwned(true)}
                  className="mr-2"
                />
                Yes
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  name="car"
                  onChange={() => setCarOwned(false)}
                  className="mr-2"
                  defaultChecked
                />
                No
              </label>
            </div>
          </div>

          {/* Submit Button */}
          <div className="text-center">
            <button
              onClick={calculateDahej}
              className="bg-gradient-to-r from-yellow-400 to-pink-500 hover:from-yellow-500 hover:to-pink-600 text-white font-semibold px-6 py-2 rounded shadow-md transition duration-300"
            >
              Calculate Dahej
            </button>
          </div>

          {/* Result */}
          {dahej !== null && (
            <p className="mt-4 text-xl font-bold text-center text-green-700">
               Dahej Value: ₹{dahej.toLocaleString()}
            </p>
          )}
        </div>

        {/* Right: Info / Awareness */}
        <div className="w-full md:w-1/2 bg-red-50 border-l-4 border-red-400 p-6 rounded-lg shadow-sm text-red-800">
          <h2 className="text-2xl font-bold mb-2">⚠️ Say NO to Dowry</h2>
          <p className="mb-3">
            Dowry (Dahej) is illegal in India under the Dowry Prohibition Act, 1961.
          </p>
          <p className="mb-3">
            Demanding or giving dowry is a punishable offense with imprisonment and fine.
          </p>
          <p className="font-semibold">
            Promote equality. Respect individuals, not wealth.
          </p>
        </div>
      </div>
    </>
  );
}

export default App;
