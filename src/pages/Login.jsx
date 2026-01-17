import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../services/firebase";
import { FcGoogle } from "react-icons/fc";

export default function Login() {
  return (
    <div className="h-screen flex items-center justify-center bg-slate-900 px-4">
      <button
        onClick={() => signInWithPopup(auth, provider)}
        className="flex items-center gap-3 px-5 py-3 bg-white text-slate-800 rounded-lg shadow hover:scale-105 transition"
      >
        <FcGoogle size={22} />
        <span className="font-medium">Sign in with Google</span>
      </button>
    </div>
  );
}
