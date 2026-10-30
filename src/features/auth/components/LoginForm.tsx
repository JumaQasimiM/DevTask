import type { LoginProps } from "../type";
import { Link } from "react-router-dom";

function LoginForm({
  username,
  password,
  onUsernameChange,
  onPasswordChange,
  onLogin,
}: LoginProps) {
  return (
    <form onSubmit={onLogin} className="flex flex-col gap-5">
      {/* username */}
      <div className="flex flex-col gap-1">
        <label htmlFor="username" className="font-semibold text-gray-600">
          Benutzername
        </label>
        <input
          id="username"
          type="text"
          value={username}
          onChange={onUsernameChange}
          placeholder="Benutzername eingeben"
          required
          className="rounded border-none p-2 outline-2 outline-gray-400 transition-all focus:outline-gray-600"
        />
      </div>

      {/* Password */}
      <div className="flex flex-col gap-1">
        <label htmlFor="password" className="font-semibold text-gray-600">
          Passwort
        </label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={onPasswordChange}
          placeholder="Passwort eingeben"
          required
          className="rounded border-none p-2 outline-2 outline-gray-400 transition-all focus:outline-gray-600"
        />
      </div>

      {/* login btn */}
      <button
        type="submit"
        className="rounded bg-teal-800 p-2 text-white transition-colors hover:bg-teal-900"
      >
        Anmelden
      </button>

      {/* Password forgot */}
      <p className="cursor-pointer text-center text-sm text-gray-600">
        Passwort vergessen?
      </p>

      {/* or */}
      <div className="flex items-center gap-3">
        <div className="h-px flex-1 bg-gray-300" />
        <span className="text-sm text-gray-500">oder</span>
        <div className="h-px flex-1 bg-gray-300" />
      </div>

      {/* rigerster */}
      <p className="text-center text-sm text-gray-600">
        Noch kein Konto?{" "}
        <Link
          to="/register"
          className="font-semibold text-teal-800 hover:underline"
        >
          Registrieren
        </Link>
      </p>
    </form>
  );
}

export default LoginForm;
