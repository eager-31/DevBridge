import React from 'react';

function Events() {

  const upcomingEvents = [
    {
      id: 1,
      title: "Codeforces Round #945",
      date: "May 02, 2026",
    },
    {
      id: 2,
      title: "React Developers Meetup",
      date: "May 15, 2026",
    },
    {
      id: 3,
      title: "Global Next.js Hackathon",
      date: "June 10, 2026",
    },
    {
      id: 4,
      title: "SDE-1 Mock Interviews",
      date: "July 05, 2026",
    }
  ];

  return (
    <div>
      <div className="md:flex flex-col rounded-xl p-4 w-full shadow-md bg-base-100 text-content-200">
        <div className="flex gap-2 mb-5 justify-between items-center ">
          <div className="flex gap-3 items-center">
            <span className="material-symbols-outlined text-primary">
              calendar_month
            </span>
            <div className="font-bold">Events</div>
          </div>
          <div className="link link-primary link-hover cursor-pointer">View All</div>
        </div>

        <div className="flex flex-col gap-2 w-full">
       
          {upcomingEvents.map((event) => (
            <div key={event.id} className="border-gray-100 shadow-sm p-2 rounded-lg hover:bg-gray-50 transition-colors">
              <div className="flex flex-row justify-between items-center w-full flex-wrap">
                <div className='flex flex-col'>
                  <span className="name font-semibold text-sm">{event.title}</span>
                  <span className="time text-[12px] text-gray-500">{event.date}</span>
                </div>
                <span className='link link-secondary link-hover text-sm p-2 cursor-pointer'>View</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Events;