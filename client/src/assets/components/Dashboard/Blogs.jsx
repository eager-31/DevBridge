import React from 'react';

const Forums = () => {
    // Array of blog data - clean and easy to maintain
    const blogPosts = [
        {
            id: 1,
            title: "Clean up your resume",
            comments: "20 comments",
            image: "/photo/post1.png" // Using the public folder path
        },
        {
            id: 2,
            title: "React v19 Features", // Updated to a more recent version context
            comments: "15 comments",
            image: "/photo/post2.png"
        },
        {
            id: 3,
            title: "MERN Stack vs Next.js",
            comments: "42 comments",
            image: "/photo/post3.png"
        },
        {
            id: 4,
            title: "Mastering PostgreSQL", // Tech-focused instead of dragon training
            comments: "18 comments",
            image: "/photo/post4.png"
        }
    ];

    return (
        <div className="md:display md:flex flex-col p-4 rounded-xl bg-base-100 shadow-md">
            <div className="flex gap-2 justify-between w-full items-center mb-3">
                <div className="flex gap-3 items-center">
                    <span className="material-symbols-outlined text-primary">
                        forum
                    </span>
                    <div className="font-bold">Recent Blogs</div>
                </div>
                <div className="link link-primary link-hover cursor-pointer">View All</div>
            </div>
            
            <div className="md:flex hidden md:display flex-col gap-2">
                {/* Mapping over the blogPosts array */}
                {blogPosts.map((post) => (
                    <div key={post.id} className="flex gap-2 shadow-sm p-2 rounded-lg hover:bg-gray-50 transition-colors">
                        <div>
                            <img
                                src={post.image}
                                alt={post.title}
                                className="w-[45px] h-[45px] object-cover rounded-full"
                            />
                        </div>
                        <div className="flex flex-row justify-between items-center w-full flex-wrap">
                            <div className='flex flex-col'>
                                <span className="name font-semibold text-sm">{post.title}</span>
                                <span className="time text-[12px] text-gray-500">{post.comments}</span>
                            </div>
                            <span className='link link-secondary link-hover text-sm p-2 cursor-pointer'>View</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Forums;