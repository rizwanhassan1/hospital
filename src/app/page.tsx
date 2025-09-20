"use client";

const Home = () => {
  return (
    <section className="space-y-12">
      {/* Hero Section */}
      <div className="grid md:grid-cols-2 gap-8 items-center bg-blue-50 p-8 rounded-lg shadow-md">
        <div className="space-y-4">
          <h2 className="text-4xl font-bold text-blue-900">Welcome to City Hospital</h2>
          <p className="text-lg text-gray-700">
            Providing quality healthcare services with compassion and care. 
            Our team of expert doctors and nurses are here for you 24/7.
          </p>
          <a
            href="#contact"
            className="bg-blue-900 text-white px-5 py-2 rounded hover:bg-blue-700 inline-block"
          >
            Book Appointment
          </a>
        </div>
        <div className="flex justify-center">
          <img
            src="https://via.placeholder.com/400x300"
            alt="Hospital"
            className="rounded-lg shadow-lg"
          />
        </div>
      </div>

      {/* Services Section */}
      <div id="services" className="space-y-6">
        <h3 className="text-2xl font-bold text-blue-900 border-b pb-2">Our Services</h3>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white shadow-md p-4 rounded-lg">
            <h4 className="font-semibold text-lg">Emergency Care</h4>
            <p className="text-gray-600 mt-2">
              24/7 emergency services with trained staff and modern equipment.
            </p>
          </div>
          <div className="bg-white shadow-md p-4 rounded-lg">
            <h4 className="font-semibold text-lg">General Checkup</h4>
            <p className="text-gray-600 mt-2">
              Comprehensive health checkups for individuals and families.
            </p>
          </div>
          <div className="bg-white shadow-md p-4 rounded-lg">
            <h4 className="font-semibold text-lg">Pharmacy</h4>
            <p className="text-gray-600 mt-2">
              In-house pharmacy with all essential medicines available.
            </p>
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div id="contact" className="space-y-6">
        <h3 className="text-2xl font-bold text-blue-900 border-b pb-2">Contact Us</h3>
        <p className="text-gray-700">We are here to help you. Reach out to us anytime:</p>
        <div className="space-y-2">
          <p><strong>📍 Address:</strong> 123 Main Street, City Center</p>
          <p><strong>📞 Phone:</strong> +1 234 567 890</p>
          <p><strong>📧 Email:</strong> info@cityhospital.com</p>
        </div>
      </div>
    </section>
  );
};

export default Home;
