import React from "react";
import Image from "next/image";

const About = () => {
  return (
    <div className="text-center">
      <h2 className="text-3xl font-bold mb-4">About Us</h2>
      <Image
        src="/bbb.jpeg"
        alt="About Classroom"
        width={500}
        height={300}
        className="mx-auto rounded-lg shadow"
      />
      <p className="mt-4 text-lg">
        We provide high-quality classroom accessories to make learning easier and fun.
      </p>
    </div>
  );
};

export default About;
