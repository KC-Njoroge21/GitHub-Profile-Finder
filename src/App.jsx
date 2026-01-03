import React, { useEffect, useState } from "react";
import Profile from "./Profile";

const App = () => {
  const [name, setName] = useState("John");
  const [loading, setLoading] = useState(false);
  const [profileData, setProfileData] = useState([]);

  const url = `https://api.github.com/users/${name}`

  const fetchData = async () => {
    setLoading(true)
    try {
      const response =  await fetch(url)
      const data = await response.json()
      setProfileData(data)
      setLoading(false)
      setName('')
    } catch (error) {
      console.log(error)
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])



  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name) {
      // display alert
    }
    else {
      const newUser = name
      setName(newUser)
      fetchData()
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center text-4xl font-semibold h-screen">
        Loading...
      </div>
    )
  }

  return (
    <section>
      <div className="flex flex-col items-center gap-6">
        <div className="flex flex-col items-center gap-2">
          <h1 className="text-4xl font-semibold">Github Profile finder</h1>
          <div className="bg-amber-300 h-1 w-48"></div>
        </div>
        <form action="" onSubmit={handleSubmit}>
          <div className="flex gap-4">
            <input
              className="border-gray-400 border p-2 rounded-lg outline-none"
              type="text"
              placeholder="e.g. Kevin" value={name} onChange={(e) => {setName(e.target.value)}}
            />
            <button className="bg-green-400 text-white text-[18px] p-2 rounded-md cursor-pointer font-semibold hover:opacity-80">
              Search
            </button>
          </div>
        </form>
        {/* {
          profileData === null ? null :  <Profile profileData={profileData} />
        } */}
        <Profile profileData={profileData} />
      </div>
    </section>
  );
};

export default App;
