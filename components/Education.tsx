import React from "react";
import { achievements, education } from "@/data";
import { FaTrophy } from "react-icons/fa6";

const cardStyle = {
  background: "rgb(4,7,29)",
  backgroundColor: "linear-gradient(90deg, rgba(4,7,29,1) 0%, rgba(12,14,35,1) 100%)",
};

const Education = () => {
  return (
    <section id="education" className="py-20 md:px-20">
      <h1 className="heading">
        Education &amp; <span className="text-purple">Achievements</span>
      </h1>

      <div className="grid md:grid-cols-2 gap-6 mt-14">
        <div className="flex flex-col gap-4">
          {education.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-white/[0.1] p-5"
              style={cardStyle}
            >
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1">
                <h2 className="font-bold text-lg">{item.school}</h2>
                <p className="text-gray-500 text-sm whitespace-nowrap">
                  {item.period}
                </p>
              </div>
              <p className="text-white-200 mt-1">{item.degree}</p>
              {item.note && (
                <p className="text-gray-500 text-sm mt-1">{item.note}</p>
              )}
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-4">
          {achievements.map((achievement, index) => (
            <div
              key={index}
              className="flex items-start gap-3 rounded-2xl border border-white/[0.1] p-5"
              style={cardStyle}
            >
              <FaTrophy className="text-purple mt-1 shrink-0" />
              <p className="text-white-200">{achievement}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
