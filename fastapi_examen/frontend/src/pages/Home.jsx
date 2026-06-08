import { Link } from "react-router-dom";
import { MdWavingHand } from "react-icons/md";

function Home() {
  const userEmail = "SkillSwap User";

  const cards = [
    {
      link: "/users/create",
      title: "Create Users",
      desc: "View and manage platform users",
      color: "from-blue-500 to-indigo-600",
    },
    {
      link: "/skills/create",
      title: "Create Skills",
      desc: "Browse available skills",
      color: "from-green-500 to-emerald-600",
    },
    {
      link: "/offers/create",
      title: "Create Offers",
      desc: "Skills offered by users",
      color: "from-purple-500 to-violet-600",
    },
    {
      link: "/requests/create",
      title: "Create Requests",
      desc: "Skills users are looking for",
      color: "from-orange-500 to-red-500",
    },
    {
      link: "/swap-proposals/create",
      title: "Create Swap Proposals",
      desc: "Manage swap proposals",
      color: "from-yellow-500 to-amber-600",
    },
    {
      link: "/matching",
      title: "Matching",
      desc: "Find compatible swaps",
      color: "from-pink-500 to-rose-500",
    },
    {
      link: "/analytics",
      title: "Analytics",
      desc: "Platform statistics",
      color: "from-gray-700 to-gray-900",
    },
    {
      link: "/recommendations",
      title: "Recommendations",
      desc: "Suggested exchanges",
      color: "from-cyan-500 to-blue-500",
    },
  ];

  return (
    <div>
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-gray-800">
          Welcome back, {userEmail}
          <MdWavingHand />
        </h1>

        <p className="text-gray-600 mt-2">SkillSwap Arena dashboard</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7">
        {cards.map((card, index) => (
          <Link
            key={index}
            to={card.link}
            className={`rounded-2xl shadow-lg p-6 text-white bg-linear-to-br ${card.color} hover:scale-105 transition duration-300`}
          >
            <h2 className="text-2xl font-bold mb-3">{card.title}</h2>

            <p className="text-sm opacity-90">{card.desc}</p>

            <div className="mt-6 text-sm font-semibold">Open </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Home;
