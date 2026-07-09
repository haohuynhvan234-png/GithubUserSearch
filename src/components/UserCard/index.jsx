export default function UserCard({ isDark, user }) {
  const cardClasses = isDark
    ? "bg-[#1D293D] border border-[#090e1c]"
    : "bg-white border border-gray-200";
  const headingClasses = isDark ? "text-white" : "text-gray-900";
  const subTextClasses = isDark ? "text-slate-400" : "text-gray-500";
  const pillClasses = isDark
    ? "rounded-full bg-slate-700 px-4 py-2 text-sm font-medium text-slate-200"
    : "rounded-full bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700";



  return (
    <div className={`${cardClasses} rounded-xl p-6 shadow-sm`}>
      <div className="flex flex-col gap-6 sm:flex-row">
        <div className="flex-shrink-0">
          <img
            src={user.avatar_url}
            alt={user.name || user.login}
            className={`h-24 w-24 rounded-full object-cover border ${isDark ? "border-slate-600" : "border-gray-200"}`}
            onError={(e) => {
              e.target.src = "/diverse-user-avatars.png";
            }}
          />
        </div>

        <div className="flex-1">
          <h2 className={`text-2xl font-bold ${headingClasses}`}>
            {user.name || user.login}
          </h2>

          <a
            href={user.html_url}
            target="_blank"
            rel="noreferrer"
            className={"text-green-500 hover:underline"}
          >
            @{user.login}
          </a>

          <p className={`mt-2 ${subTextClasses} italic`}>
            {user.bio || "This profile has no bio"}
          </p>

          <div className="mt-4 flex flex-wrap gap-3">
            <div className={pillClasses}>
              <span className={`font-bold ${headingClasses}`}>{user.public_repos}</span> Repos
            </div>

            <div className={pillClasses}>
              <span className={`font-bold ${headingClasses}`}>{user.followers}</span> Followers
            </div>

            <div className={pillClasses}>
              <span className={`font-bold ${headingClasses}`}>{user.following}</span> Following
            </div>
          </div>

          <div className={`mt-5 flex flex-col gap-2 text-sm ${subTextClasses}`}>
            <div>
              Joined {new Date(user.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
            </div>

            <a
              href={user.html_url}
              target="_blank"
              rel="noreferrer"
              className={isDark ? "text-blue-400 hover:underline break-all" : "text-blue-600 hover:underline break-all"}
            >
              {user.html_url}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
