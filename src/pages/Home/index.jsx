import { useState, useEffect } from "react";
import Header from "@/components/Header";
import SearchForm from "@/components/SearchForm";
import UserCard from "@/components/UserCard";
import { searchUser } from "@/services/githubService";

export default function Home() {
  const [username, setUsername] = useState('')
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem('theme') === 'dark';
  });

  const cardClasses = isDark
    ? "bg-[#1D293D] border border-[#090e1c]"
    : "bg-white border border-gray-200";

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)

    setLoading(true)
    try {
      const data = await searchUser(username)
      setUser(data)
    } catch (err) {
      setError(err.message)
      setUser(null)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark(!isDark);

  return (
    <div className="min-h-screen bg-white dark:bg-[#0f172a] transition-colors duration-200 text-gray-900 dark:text-white flex flex-col">
      <Header isDark={isDark} toggleTheme={toggleTheme} />

      <main className="flex-1 p-4 w-full flex flex-col items-center">
        <div className="w-full max-w-3xl flex flex-col gap-6 mt-8">
          <SearchForm isDark={isDark} handleSubmit={handleSubmit} username={username} setUsername={setUsername} loading={loading} />
          {loading ? (
            <div className="flex items-center justify-center ">
              <div className="flex flex-col items-center rounded-xl  px-8 py-6 shadow-sm dark:border-slate-700 dark:bg-slate-800">
                <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-200 border-t-[#74e59e]"></div>

                <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
                  Searching for user...
                </p>
              </div>
            </div>
          ) : error ? (
            <div className={`rounded-xl border px-6 py-4 ${isDark ? "border-red-800 bg-red-950/40" : "border-red-200 bg-red-50"}`}>
              <span id="errorText" className={`text-sm font-medium ${isDark ? "text-red-400" : "text-red-600"}`}>
                {error}
              </span>
            </div>
          ) : !user ? (
            <div className="w-full bg-white dark:bg-slate-800 rounded-xl py-12 px-8 shadow-sm border border-gray-200 dark:border-slate-700 flex flex-col items-center justify-center text-center">
              <svg
                className="w-16 h-16 text-gray-400 dark:text-gray-500 mb-6"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
              </svg>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Welcome to GitHub User Search</h2>
              <p className="text-gray-500 dark:text-gray-400 max-w-lg">
                Enter a GitHub username above to discover detailed profile information,
                <br />
                including repositories, followers, and more.
              </p>
            </div>
          ) : (
            <UserCard user={user} isDark={isDark} />
          )}
        </div>
      </main>
    </div>
  );
}
