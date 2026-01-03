import React from 'react'

const Profile = (props) => {

  const { avatar_url,
    followers,
    following,
    public_repos,
    name,
    login } = props.profileData

  return (
    <div className='shadow-lg p-2 w-80 flex flex-col items-center'>
     <div className='w-50 h-50 rounded-full overflow-hidden outline-amber-400 outline-2 ' >
       <img className='w-full h-full object-cover ' src={avatar_url} alt="" />
     </div>
      <div  className='text-[18px] flex flex-col gap-2 font-semibold tracking-wide'>
      <p >Name: {name}</p>
      <p>Login: {login}</p>
      <p>Followers: {followers}</p>
      <p>Following: {following}</p>
      <p>Public repos: {public_repos}</p>
      </div>
    </div>
  )
}

export default Profile