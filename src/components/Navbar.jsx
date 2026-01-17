import { signOut } from "firebase/auth";
import { auth } from "../services/firebase";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { FiSettings, FiLogOut } from "react-icons/fi";

export default function Navbar() {
  const { user } = useSelector((state) => state.auth);

  return (
    <nav className="bg-slate-800 px-4 sm:px-6 py-3 flex justify-between items-center">
      <Link to="/" className="text-sky-400 text-lg sm:text-xl font-bold">
        Weather Dashboard
      </Link>

      <div className="flex items-center gap-3 sm:gap-5">
        <Link
          to="/settings"
          className="text-white hover:text-sky-400 flex items-center gap-1"
        >
          <FiSettings size={18} />
          <span className="hidden sm:inline">Settings</span>
        </Link>

        <img
          src={user.photo}
          alt="profile"
          className="h-7 w-7 sm:h-8 sm:w-8 rounded-full"
        />

        <button
          onClick={() => signOut(auth)}
          className="bg-rose-500 px-2 sm:px-3 py-1 rounded text-white flex items-center gap-1"
        >
          <FiLogOut />
          <span className="hidden sm:inline">Logout</span>
        </button>
      </div>
    </nav>
  );
}
