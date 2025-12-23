import React from 'react';

const Contact = () => {
  return (
    <section className="h-full flex flex-col items-center justify-center px-6 py-12">
      <h2 className="text-4xl font-bold text-center mb-12">
        <span className="text-black dark:text-white">GET IN</span>{' '}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-orange-400 to-yellow-400">
          TOUCH
        </span>
      </h2>

      <div className="grid md:grid-cols-2 gap-12 w-full max-w-7xl">
        {/* Left Contact Info */}
        <div>
          <h3 className="text-xl font-semibold text-black dark:text-white">DON'T BE SHY!</h3>
          <p className="text-lg text-black dark:text-gray-300 mt-4">
            I'm always excited to connect and collaborate. Feel free to reach out about new opportunities,
            web development ideas, or just to say hello!
          </p>

          <div className="flex items-start mt-6 space-x-4">
            <i className="fas fa-map-marker-alt text-yellow-500 text-xl mt-1"></i>
            <div>
              <p className="font-bold text-black dark:text-white">ADDRESS</p>
              <p className="text-gray-800 dark:text-gray-300">
                Gurugram, Haryana, <strong>India</strong>
              </p>
            </div>
          </div>

          <div className="flex items-start mt-4 space-x-4">
            <i className="fas fa-envelope text-yellow-500 text-xl mt-1"></i>
            <div>
              <p className="font-bold text-black dark:text-white">EMAIL</p>
              <p className="text-gray-800 dark:text-gray-300">sharmaadarsh073@gmail.com</p>
            </div>
          </div>

          <div className="flex items-start mt-4 space-x-4">
            <i className="fas fa-phone text-yellow-500 text-xl mt-1"></i>
            <div>
              <p className="font-bold text-black dark:text-white">PHONE</p>
              <p className="text-gray-800 dark:text-gray-300">+91 8934027168</p>
            </div>
          </div>

          <div className="flex gap-4 pt-6 text-xl">
            <a href="#" className="text-gray-500 hover:text-white">
              <i className="fab fa-facebook-f"></i>
            </a>
            <a href="#" className="text-gray-500 hover:text-white">
              <i className="fab fa-twitter"></i>
            </a>
            <a href="#" className="text-gray-500 hover:text-white">
              <i className="fab fa-linkedin-in"></i>
            </a>
            <a href="#" className="text-gray-500 hover:text-white">
              <i className="fab fa-github"></i>
            </a>
          </div>
        </div>

        {/* Contact Form */}
        <div className="space-y-5">
          <div className="flex flex-col md:flex-row gap-4">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full md:w-1/2 px-4 py-3 bg-white text-black border border-black rounded-full text-sm focus:outline-none dark:bg-gray-800 dark:text-white dark:border-gray-500"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full md:w-1/2 px-4 py-3 bg-white text-black border border-black rounded-full text-sm focus:outline-none dark:bg-gray-800 dark:text-white dark:border-gray-500"
            />
          </div>

          <input
            type="text"
            placeholder="Subject"
            className="w-full px-4 py-3 bg-white text-black border border-black rounded-full text-sm focus:outline-none dark:bg-gray-800 dark:text-white dark:border-gray-500"
          />

          <textarea
            rows="6"
            placeholder="Your Message"
            className="w-full px-4 py-3 bg-white text-black border border-black rounded-2xl text-sm focus:outline-none resize-none dark:bg-gray-800 dark:text-white dark:border-gray-500"
          ></textarea>

          <button className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-pink-500 via-orange-400 to-yellow-400 text-white rounded-full hover:brightness-110 transition">
            SEND MESSAGE <i className="fas fa-paper-plane"></i>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Contact;
