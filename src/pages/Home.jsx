import React from "react";
import JobForm from "../JobForm.jsx";
import Content from "../Content.jsx";

const Home = ({
  filteredArticles,
  isLoading,
  error,
  handleAdd,
  filterText,
  setFilterText,
  showCountOfArticlesFound,
}) => {
  console.log(filteredArticles);

  return (
    <Content articles={filteredArticles} isLoading={isLoading} error={error}>
      <JobForm onAdd={handleAdd} />
      <input
        className={"border p-2 rounded w-full mb-4"}
        type="text"
        placeholder={"Filter by title or excerpt..."}
        value={filterText}
        onChange={(e) => {
          setFilterText(e.target.value);
        }}
      />
      {!isLoading && !error && (
        <p className={"text-gray-600 text-center mb-1"}>
          {showCountOfArticlesFound()}
        </p>
      )}{" "}
    </Content>
  );
};

export default Home;
