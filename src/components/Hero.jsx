import React from 'react';
import hero from '../assets/profilepic11.jpg';

const Hero = () => {
  return (
    <section className="flex flex-col items-center text-center px-4 py-34 md:px-8" id="home">
      <img
        src={hero}
        alt="Adarsh Sharma"
        className="w-40 h-40 md:w-52 md:h-52 lg:w-60 lg:h-60 rounded-full border-4 border-gray-700 object-cover object-top"
      />

      <h2 className="mt-6 text-4xl sm:text-5xl font-bold max-w-4xl">
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-orange-400 to-yellow-400">
        Hii, I'm Adarsh Sharma<br />
        </span>{' '}
        A passionate Full-Stack developer.
      </h2>

      <p className="mt-4 text-lg max-w-xl text-black dark:text-gray-300">
         Currently workinng as a Full-Stack Developer Intern at AarvyTechnologies. Previously Completed 3-Months Internship from Unified Mentor. Open to new opportunities and happy to connect.
      </p>
      <div className="mt-8 flex flex-col sm:flex-row gap-4">
        <a
          href="https://www.linkedin.com/in/adarsh-sharma-02151a246/"
          className="bg-gradient-to-r from-pink-500 to-orange-400 px-6 py-3 rounded-full text-white font-medium shadow-lg"
        >
          Connect with me
        </a>
        <a
          href="/adarsh-resume.pdf"
          download
          className="border px-6 py-3 rounded-full font-medium border-black text-black dark:text-white dark:border-white"
        >
          My Resume
        </a>
      </div>
    </section>
  );
};

export default Hero;
