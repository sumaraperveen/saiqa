import React from "react";
import Image from "next/image";

const Home = () => {
  return (
    <div className="text-center">
      <h2 className="text-3xl font-bold mb-4">Welcome to Classroom Accessories</h2>
      <Image
        src="/bbb.jpeg"
        alt="Classroom Accessories"
        width={400}
        height={200}
        className="mx-auto rounded-lg shadow"
      />
      <p className="mt-4 text-lg">Find the best accessories for your classroom here.</p>
    </div>
  );
};

export default Home;
