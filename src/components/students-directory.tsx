"use client";

import { Search } from "lucide-react";

interface Student {
  name: string;
  class: string;
  accuracy: number;
  xp: number;
  avatar: string;
  img?: string;
}

const allStudents: Student[] = [
  {
    name: "Ahan Kumar",
    class: "Class 8",
    accuracy: 96,
    xp: 830,
    avatar: "AK",
    img: "/man1.jpg",
  },
  {
    name: "Hvff",
    class: "Class 7",
    accuracy: 94,
    xp: 295,
    avatar: "HV",
    img: "Hv",
  },
  {
    name: "Flower Girl",
    class: "Class 6",
    accuracy: 93,
    xp: 190,
    avatar: "FG",
    img: "/man1.jpg",
  },
  {
    name: "12 June Child Test",
    class: "Class 5",
    accuracy: 92,
    xp: 165,
    avatar: "JC",
    img: "/man2.jpg",
  },
  {
    name: "Hcdff",
    class: "Class 4",
    accuracy: 91,
    xp: 160,
    avatar: "HC",
    img: "/man2.jpg",
  },
  {
    name: "Eva",
    class: "Class 3",
    accuracy: 90,
    xp: 145,
    avatar: "EV",
    img: "/man1.jpg",
  },
  {
    name: "Sophia Kim",
    class: "Class 2",
    accuracy: 89,
    xp: 138,
    avatar: "SK",
    img: "/man2.jpg",
  },
  {
    name: "James Wilson",
    class: "Class 6",
    accuracy: 88,
    xp: 132,
    avatar: "JW",
    img: "/man2.jpg",
  },
  {
    name: "Olivia Davis",
    class: "Class 5",
    accuracy: 87,
    xp: 128,
    avatar: "OD",
    img: "/man2.jpg",
  },
  {
    name: "Liam Garcia",
    class: "Class 1",
    accuracy: 86,
    xp: 120,
    avatar: "LG",
    img: "/man2.jpg",
  },
  {
    name: "Ava Martinez",
    class: "Class 3",
    accuracy: 85,
    xp: 100,
    avatar: "AM",
    img: "/man1.jpg",
  },
  {
    name: "Noah Thompson",
    class: "Class 4",
    accuracy: 83,
    xp: 95,
    avatar: "NT",
    img: "/man2.jpg",
  },
];

export function StudentsDirectory() {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6">
      <div className="mb-6 flex items-center justify-between">
        <div className="">
          <h2 className="text-lg font-semibold text-blue-500">All Students</h2>
          <p className="text-sm text-gray-600">
            Complete student directory with performance details
          </p>
        </div>

        <div className="flex gap-4 mt-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search students..."
              className="pl-10 pr-3 py-2 w-full border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <button className="px-4 py-2 border border-gray-300 rounded-md text-sm hover:bg-gray-100">
            All Classes
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {allStudents.map((student, index) => (
          <div
            key={index}
            className="bg-white border border-gray-100 rounded-lg shadow hover:shadow-md transition p-4 flex flex-row space-x-2 items-center"
          >
            <div className="w-16 h-16 flex items-center justify-center">
              {student.img ? (
                <img
                  src={student.img}
                  alt={student.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
              ) : (
                student.avatar
              )}
            </div>

            <div className="grid">
              <h4 className="font-medium text-sm text-gray-900">
                {student.name}
              </h4>
              <p className="text-xs text-gray-600">{student.class}</p>

              <div className="mt-2 text-center flex">
                <p className="font-semibold text-blue-600 text-xs">
                  {student.xp} XP
                </p>
                <p className="text-xs text-gray-600">
                  {student.accuracy}% Accuracy
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 text-center ">
        <button className="px-4 shadow-xl shadow-blue-100 py-2 border border-gray-300 rounded-md text-sm hover:bg-gray-100">
          Load More Students (233 remaining)
        </button>
      </div>
    </div>
  );
}
