import React, { useState, useEffect, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { FaUserFriends } from "react-icons/fa";
import { IoPersonAddSharp } from "react-icons/io5";
import { FaUserCheck } from "react-icons/fa6";
import Loading from '../subcomponents/Loading';
import { axiosPrivate } from '../../../api/axios';
import { notificationTemplate } from '../../utils/notificationTemplate';

function Activity({ refreshPosts, auth, setAuth }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true);
      try {
        const response = await axiosPrivate.get('/api/users', {
          headers: {
            Authorization: `Bearer ${auth?.accessToken}`
          }
        });
        setUsers(response.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, [auth?.accessToken]);

  const suggestedUsers = useMemo(() => {
    if (!auth || !auth.following || !users.length) return [];
    return [...users]
      .filter(user =>
        user._id !== auth.id &&
        !auth.following.includes(user._id)
      )
      .sort(() => 0.5 - Math.random())
      .slice(0, 5);
  }, [users, auth]);

  return (
    <div>
      <div className="bg-base-100 md:flex flex-col p-4 rounded-xl shadow-md sm:w-full">
        <div className="flex gap-2 justify-between w-full items-center mb-3 sm:w-full">
          <div className="flex gap-3 items-center justify-center">
            <span className="material-symbols-outlined text-primary">
              <FaUserFriends />
            </span>
            <div className="font-bold">People You May Know</div>
          </div>
        </div>
        <div className="md:flex flex-col gap-2">
          {loading ? (
            <Loading />
          ) : (
            suggestedUsers.map((user, i) => {
              const isFollowing = auth?.following.includes(user._id);

              const handleFollow = async () => {
                try {
                  await axiosPrivate.post(`/api/users/follow/${user._id}`, {}, {
                    headers: {
                      Authorization: `Bearer ${auth?.accessToken}`
                    }
                  });

                  if (!isFollowing) {
                    setAuth(prev => ({
                      ...prev,
                      following: [...prev.following, user._id]
                    }));

                    const payload = notificationTemplate.follow(auth, user._id);
                    try {
                      await axiosPrivate.post('/system/notifications', payload, {
                        headers: {
                          Authorization: `Bearer ${auth?.accessToken}`
                        }
                      });
                      refreshPosts();
                    } catch (err) {
                      console.error('Failed to notify user:', err);
                    }
                  } else {
                    setAuth(prev => ({
                      ...prev,
                      following: prev.following.filter(id => id !== user._id)
                    }));

                    const payload = {
                      type: 'follow',
                      from: auth?.id,
                      to: user._id,
                    }

                    try {
                      await axiosPrivate.delete('/system/notifications', {
                        headers: {
                          Authorization: `Bearer ${auth?.accessToken}`,
                        },
                        data: payload
                      });
                      refreshPosts();
                    } catch (err) {
                      console.error('Failed to delete notification:', err);
                    }
                  }
                } catch (err) {
                  console.error(err);
                }
              };

              return (
                <div className="flex gap-2 shadow-sm p-2 rounded-lg hover:bg-gray-50 transition-colors" key={i}>
                  <div className="flex flex-row justify-between items-center w-full flex-wrap">
                    <Link to={`/profile/${user.username}`} className='flex flex-row justify-start items-center flex-wrap'>
                      <img
                        src={user.avatar || "/photo/profile.jpg"}
                        alt={user.username}
                        className="w-[45px] h-[45px] object-cover rounded-full"
                      />
                      <div className='flex flex-col ml-2'>
                        <span className="font-semibold text-sm">{`${user.firstName} ${user.lastName}`}</span>
                        <span className="text-[12px] text-gray-500">@{user.username}</span>
                      </div>
                    </Link>
                    <span className='link link-secondary link-hover text-lg p-2 cursor-pointer' onClick={() => handleFollow()}>
                      {isFollowing ? <FaUserCheck /> : <IoPersonAddSharp />}
                    </span>
                  </div>
                </div>
              )
            })
          )}
        </div>
      </div>
    </div>
  )
}

export default Activity;