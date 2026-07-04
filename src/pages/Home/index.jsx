import { useState, useEffect } from "react";
import Header from "@/components/Header";
import SearchForm from "@/components/SearchForm";
import UserCard from "@/components/UserCard";

export default function Home() {
  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem('theme') === 'dark';
  });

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
          <SearchForm isDark={isDark} />
          <UserCard />
        </div>
      </main>
    </div>
  );
}
