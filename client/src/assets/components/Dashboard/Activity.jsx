import React from 'react';



function Activity() {
  const activities = [
    {
      id: 1,
      name: "Google",
      time: "New Job: MERN Stack Developer",
     
      image: "/photo/post1.png", 
    },
    {
      id: 2,
      name: "Rahul Sharma",
      time: "Shared a post on Next.js",
      image: "/photo/post2.png",
    },
    {
      id: 3,
      name: "Neha Singh",
      time: "Solved 300+ LeetCode problems",
      image: "/photo/post3.png",
    },
    {
      id: 4,
      name: "Zomato",
      time: "New Job Listing: SDE-1",
      image: "/photo/post4.png",
    },
  ];

  return (
    <div>
      <div className="bg-base-100 md:flex flex-col p-4 rounded-xl shadow-md sm:w-full">
        <div className="flex gap-2 justify-between w-full items-center mb-3 sm:w-full">
          <div className="flex gap-3 items-center">
            <span className="material-symbols-outlined text-primary">
              timeline
            </span>
            <div className="font-bold">Activity</div>
          </div>
        </div>
        
        <div className="md:flex flex-col gap-2">
          {activities.map((activity) => (
            <div key={activity.id} className="flex gap-2 shadow-sm p-2 rounded-lg hover:bg-gray-50 transition-colors">
              <div>
                <img
                  src={activity.image}
                  alt={activity.name}
                  className="w-[45px] h-[45px] object-cover rounded-full" 
                />
              </div>
              <div className="flex flex-row justify-between items-center w-full flex-wrap">
                <div className='flex flex-col'>
                  <span className="name font-semibold">{activity.name}</span>
                  <span className="time text-[12px] text-gray-500">{activity.time}</span>
                </div>
                <span className='link link-secondary link-hover text-sm p-2 cursor-pointer'>View</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Activity;