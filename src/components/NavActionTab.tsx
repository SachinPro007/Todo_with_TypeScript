import { Link, useSearchParams } from "react-router-dom";

const NavActionTab = () => {
  const [searchParams] = useSearchParams();
  const tab = searchParams.get("tab") || "all";

  const navTabs = [
    { name: "All", filter: "all" },
    { name: "Active", filter: "active" },
    { name: "Completed", filter: "completed" },
  ];

  return (
    <div className="flex bg-white rounded-xl p-2 space-x-2 my-4 shadow-xl">
      {navTabs.map((item) => (
        <Link
          to={`/?tab=${item.filter}`}
          key={item.filter}
          className={`py-2 px-4 rounded-lg text-sm font-medium transition-all duration-300
                        ${
                          tab === item.filter
                            ? "bg-blue-600 text-white shadow-md"
                            : "bg-transparent text-gray-600 hover:bg-gray-200"
                        }`}
        >
          {item.name}
        </Link>
      ))}
    </div>
  );
};

export default NavActionTab;
