import React from "react";
import { Link } from "react-router-dom";

const Content = ({ articles = [], children, error, isLoading }) => {
  return (
    <main className={"p-6 "}>
      {children}
      <div className={"grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5"}>
        {!isLoading &&
          !error &&
          articles.length > 0 &&
          articles.map(({ id, title, excerpt, level }) => {
            return (
              <Link to={`/job/${id}`} key={id}>
                <article
                  className={
                    "border-2  p-4 rounded-xl text-center flex flex-col justify-between"
                  }
                  key={id}
                >
                  <h2
                    className={
                      "text-lg font-bold mb-2 bg-gray-100 rounded-xl flex justify-center contain-content"
                    }
                  >
                    {title}
                  </h2>
                  <p
                    className={
                      "text-gray-600 mb-2 text-sm  text-ellipsis line-clamp-2 h-10"
                    }
                  >
                    {excerpt ?? "Unknown"}
                  </p>{" "}
                  <p
                    className={
                      "text-green-600 text-sm font-bold bg-green-100 rounded-full px-2 py-1 "
                    }
                  >
                    {level}
                  </p>
                </article>
              </Link>
            );
          })}
      </div>
      {error && (
        <p className={"text-red-600"}>
          {error.message || "Something went wrong"}
        </p>
      )}
      {isLoading && <p>Loading...</p>}
    </main>
  );
};

export default Content;
