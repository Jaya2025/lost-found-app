import React from "react";

// Example recent items data
const recentItems = [
  {
    id: 1,
    type: "Lost",
    name: "Black Wallet",
    location: "Sector 17, Chandigarh",
    date: "29 Sept",
    image: "https://via.placeholder.com/150",
  },
  {
    id: 2,
    type: "Found",
    name: "iPhone 12",
    location: "PU Campus Gate",
    date: "28 Sept",
    image: "https://via.placeholder.com/150",
  },
  {
    id: 3,
    type: "Lost",
    name: "Blue Backpack",
    location: "City Library",
    date: "30 Sept",
    image: "https://via.placeholder.com/150",
  },
];

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="flex justify-between items-center p-4 bg-blue-600 text-white">
        <h1 className="text-xl font-bold">Lost & Found</h1>
        <ul className="flex gap-6">
          <li className="hover:text-gray-200 cursor-pointer">Home</li>
          <li className="hover:text-gray-200 cursor-pointer">Report Lost</li>
          <li className="hover:text-gray-200 cursor-pointer">Report Found</li>
          <li className="hover:text-gray-200 cursor-pointer">Search Items</li>
          <li className="hover:text-gray-200 cursor-pointer">About</li>
        </ul>
      </nav>

      {/* Hero Section */}
      <section className="text-center py-16 bg-blue-100">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Lost Something? Found Something? Let’s Connect!
        </h2>
        <p className="text-gray-700 mb-6">
          Post your lost item or help others by reporting what you found.
        </p>
        <div className="flex justify-center gap-6">
          <button className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-md transition">
            Report Lost Item
          </button>
          <button className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-md transition">
            Report Found Item
          </button>
        </div>
      </section>

      {/* Search Bar */}
      <section className="px-6 py-10 max-w-2xl mx-auto">
        <input
          type="text"
          placeholder="Search by item, location, or category..."
          className="w-full p-3 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </section>

      {/* Recent Items */}
      <section className="px-6 py-10 max-w-6xl mx-auto">
        <h3 className="text-2xl font-semibold mb-6">Recent Posts</h3>
        <div className="grid md:grid-cols-3 gap-6">
          {recentItems.map((item) => (
            <div
              key={item.id}
              className="p-4 border rounded-md shadow-sm bg-white hover:shadow-lg transition"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-40 object-cover rounded-md mb-4"
              />
              <h4 className="font-bold">
                {item.type}: {item.name}
              </h4>
              <p className="text-gray-600">{item.location}</p>
              <p className="text-sm text-gray-400">Date: {item.date}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-gray-100 py-12 px-6 text-center">
        <h3 className="text-2xl font-semibold mb-6">How It Works</h3>
        <div className="flex flex-col md:flex-row justify-center gap-6">
          <div className="bg-white p-6 rounded-md shadow-md">
            <h4 className="font-bold mb-2">1. Report Lost</h4>
            <p>Upload item details & photo.</p>
          </div>
          <div className="bg-white p-6 rounded-md shadow-md">
            <h4 className="font-bold mb-2">2. Report Found</h4>
            <p>Post what you found.</p>
          </div>
          <div className="bg-white p-6 rounded-md shadow-md">
            <h4 className="font-bold mb-2">3. Match & Connect</h4>
            <p>Contact securely & return items.</p>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-12 px-6 text-center">
        <h3 className="text-2xl font-semibold mb-4">Join us in making lost things return home!</h3>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-md transition">
          Get Started
        </button>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-6 text-center">
        <p>&copy; 2025 Lost & Found App. All rights reserved.</p>
        <div className="flex justify-center gap-6 mt-2">
          <a href="#" className="hover:text-gray-400">About</a>
          <a href="#" className="hover:text-gray-400">Contact</a>
          <a href="#" className="hover:text-gray-400">Terms</a>
          <a href="#" className="hover:text-gray-400">Privacy</a>
        </div>
      </footer>
    </div>
  );
};

export default Home;
