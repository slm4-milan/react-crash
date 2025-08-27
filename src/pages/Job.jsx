import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import Button from "../Button.jsx";

const Job = ({ getJobById, isLoading }) => {
  const navigate = useNavigate();
  const { id } = useParams();
  console.log(id);
  const [job, setJob] = useState(null);

  useEffect(() => {
    const job = getJobById(id);
    console.log(job);

    setJob(job);
  }, [id, getJobById]);

  if (!job) {
    return (
      <div className={"p-6 text-center"}>
        <p>Job not found</p>
        <Button className={"mt-4"} onClick={() => navigate(-1)}>
          Go back
        </Button>
      </div>
    );
  }

  return (
    <div className={"p-6 text-center"}>
      {isLoading && <p>Loading...</p>}
      {job && (
        <div>
          <h1>Job {job.title}</h1>
          <p>{job.excerpt}</p>
          <p>{job.level}</p>
        </div>
      )}
    </div>
  );
};

export default Job;
