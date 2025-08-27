import React, { useState } from "react";
import Button from "./Button.jsx";

const levels = ["Intern", "Junior", "Mid", "Senior", "Lead"];

const JobForm = ({ onAdd }) => {
  const [title, setTitle] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [level, setLevel] = useState(levels[0]);
  const [touched, setTouched] = useState({});
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Error validation
  const hasTitleError = title.trim().length < 3;
  const hasExcerptError = excerpt.trim() === "";

  // Error messages
  const titleError =
    hasTitleError && (touched.title || formSubmitted)
      ? "Title must be at least 3 characters"
      : "";
  const excerptError =
    hasExcerptError && (touched.excerpt || formSubmitted)
      ? "Excerpt is required"
      : "";

  const isValid = !hasTitleError && !hasExcerptError;

  function handleSubmit(e) {
    e.preventDefault();

    setFormSubmitted(true);

    if (!isValid) return;

    onAdd({
      id: crypto.randomUUID(),
      title,
      excerpt,
      level,
    });

    // reset form
    setTitle("");
    setExcerpt("");
    setLevel(levels[0]);
    setTouched({});
    setFormSubmitted(false);
  }

  function handleBlur(field) {
    setTouched((prev) => ({
      ...prev,
      [field]: true,
    }));
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className={"mt-2"}>
        <label htmlFor="title">Job Title:</label>
        <input
          id="title"
          className={"border p-2 rounded w-full"}
          placeholder={"e.g. Senior Fullstack"}
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onBlur={() => handleBlur("title")}
        />
        {titleError && <p className={"text-red-500"}>{titleError}</p>}
      </div>
      <div className={"mt-2"}>
        <label htmlFor="excerpt">Excerpt:</label>
        <input
          id="excerpt"
          className={"border p-2 rounded w-full"}
          placeholder={"e.g. React/Next"}
          type="text"
          value={excerpt}
          onChange={(e) => setExcerpt(e.target.value)}
          onBlur={() => handleBlur("excerpt")}
        />
        {excerptError && <p className={"text-red-500"}>{excerptError}</p>}
      </div>
      <div className={"mt-2"}>
        <label htmlFor="level">Level:</label>
        <select
          id="level"
          className={"border p-2 rounded w-full"}
          value={level}
          onChange={(e) => setLevel(e.target.value)}
        >
          {levels.map((level) => (
            <option key={level} value={level}>
              {level}
            </option>
          ))}
        </select>
      </div>
      <Button
        disabled={!isValid}
        type={"submit"}
        className={`mx-auto my-4 block w-fit mb-10 ${isValid ? "" : "opacity-50 cursor-not-allowed"}`}
        variant={"primary"}
      >
        Add Job
      </Button>
    </form>
  );
};

export default JobForm;
