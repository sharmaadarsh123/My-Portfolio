import React from "react";

const About = () => {
  return (
    <section id="about" className="px-6 max-w-7xl mx-auto">
      <h2 className="text-4xl text-center font-bold mb-8">ABOUT</h2>
      <p className="text-lg text-center mb-12">
        Hey, I'm <strong>Adarsh Sharma,</strong> I started my coding journey with C, C++, and Python, building a strong foundation in software development. Over the years, I’ve explored a wide range of technologies, from front-end frameworks to back-end architectures and cloud solutions. Today, I primarily work with React, Next, TypeScript and Node.Js, focusing on building scalable, high-performance web and mobile applications.
       As a highly driven and motivated developer, I am always seeking new challenges that push me beyond my comfort zone. I thrive in dynamic environments where I can solve complex problems, optimize performance, and contribute to impactful projects. Whether it's architecting scalable applications, integrating cutting-edge technologies, or optimizing system performance, I am always eager to innovate and learn.
      </p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
        {[
          { value: "5+", label: "Certificates" },
          { value: "100%", label: "Dedication" },
          { value: "10+", label: "Projects" },
          { value: "6 months", label: "Experience" },
        ].map((item, i) => (
          <div
            key={i}
            className="border rounded-xl p-8 backdrop-blur-lg shadow-lg dark:border-white"
          >
            <h3 className="text-4xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-orange-400 to-yellow-400">
              {item.value}
            </h3>
            <p>{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default About;
