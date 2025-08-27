import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import Nav from "./Nav.jsx";
import { useEffect, useState } from "react";
import axios from "axios";
import { Route, Routes } from "react-router-dom";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import Home from "./pages/Home.jsx";
import Job from "./pages/Job.jsx";
import NotFound from "./pages/NotFound.jsx";

const App = () => {
  useEffect(() => {
    const controller = new AbortController();

    const fetchArticlesWithAxios = async () => {
      try {
        const response = await axios.get("/jobsData.json", {
          signal: controller.signal,
        });
        setArticles(response.data);
      } catch (error) {
        if (axios.isCancel(error)) {
          console.log("Request canceled:", error.message);
        } else setError({ message: `Failed to load data: ${error.message}` });
      } finally {
        setIsLoading(false);
      }
    };

    fetchArticlesWithAxios();
    return () => {
      controller.abort();
    };
  }, []);

  const [filterText, setFilterText] = useState("");
  const [articles, setArticles] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  function filterArticles(articles, filterText) {
    const q = filterText.trim().toLowerCase();
    if (!q) return articles;

    const includes = (article) =>
      (article ?? "").toString().toLowerCase().includes(q);

    return articles.filter(({ title, excerpt, level }) => {
      return includes(title) || includes(excerpt) || includes(level);
    });
  }

  const addSifMultipleJobs = () => {
    return filteredArticles.length > 1 ? "s" : "";
  };

  const filteredArticles = filterArticles(articles, filterText);

  function showCountOfArticlesFound() {
    return filteredArticles.length > 0
      ? `Showing ${filteredArticles.length} result${addSifMultipleJobs()}`
      : "No jobs found";
  }

  function handleAdd(article) {
    setArticles((prev) => [article, ...prev]);
  }

  function getJobById(id) {
    return filteredArticles.find((job) => job.id === id);
  }

  return (
    <>
      <Header title={"React Jobs"}>
        <p className={"text-xl font-bold text-center bg-gray-400"}>
          A simple job board built with React
        </p>
      </Header>
      <Nav
        links={[
          { text: "Home", path: "/" },
          { text: "About", path: "/about" },
          {
            text: "Contact",
            path: "/contact",
          },
        ]}
      />

      <Routes>
        <Route
          path="/"
          element={
            <Home
              filterText={filterText}
              setFilterText={setFilterText}
              showCountOfArticlesFound={showCountOfArticlesFound}
              filteredArticles={filteredArticles}
              isLoading={isLoading}
              error={error}
              handleAdd={handleAdd}
            />
          }
        />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route
          path="/job/:id"
          element={<Job getJobById={getJobById} isLoading={isLoading} />}
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </>
  );
};

export default App;
