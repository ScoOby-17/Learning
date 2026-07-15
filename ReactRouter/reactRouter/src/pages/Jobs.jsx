import React from "react";
import { Link, useLoaderData } from "react-router-dom";

const Jobs = () => {
  // by using React-Router-loadder we can only send get request 
  const jobData = useLoaderData(); //in this var we have fetched data
  return(
  <div className="jobs">
    {jobData.map((job)=>{
        return <Link>
        <h4>{job.title}</h4>
        <p>{job.location}</p>
        </Link>
    })}
  </div>
  )
};

export default Jobs;

export const jobsLoader = async () => {
  const res = await fetch("http://localhost:5000/jobs");
  return res.json();
};
