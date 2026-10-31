import { useState } from "react";
import type { FormEvent } from "react";
import LoginForm from "../features/auth/components/LoginForm";
import advImage from "../assets/bg-1.png";
import { redirect } from "react-router-dom";

const LoginPage = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // TODO: Connect to your authentication API.
    redirect("/dashboard");
  };

  return (
    <main className="mx-auto my-10 flex gap-10 min-h-[80vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl shadow-2xl outline outline-1 outline-gray-200 md:flex-row">
      {/* Left section: Branding */}
      <section className="flex w-full flex-col justify-center gap-4 bg-gray-800 p-5 text-white md:w-1/3">
        <h1 className="text-3xl font-bold mb-6">DevTask</h1>

        <p className="text-justify leading-normal text-gray-300 font-semibold">
          Verwalte deine Aufgaben, organisiere deine Projekte und bleibe mit
          DevTask produktiv.
        </p>

        <img
          src={advImage}
          alt="DevTask application illustration"
          className="mx-auto mt-6 w-full max-w-[280px] object-contain"
        />
      </section>

      {/* Right section: Login */}
      <section className="flex w-full flex-col justify-center p-6 sm:p-10 md:w-2/3">
        <div className="mb-6">
          <h2 className="mb-2 text-2xl font-bold text-gray-900">
            Willkommen zurück!
          </h2>

          <p className="text-sm text-gray-500">
            Melde dich bei deinem Konto an.
          </p>
        </div>

        <LoginForm
          username={username}
          password={password}
          onUsernameChange={(event) => setUsername(event.target.value)}
          onPasswordChange={(event) => setPassword(event.target.value)}
          onLogin={handleLogin}
        />
      </section>
    </main>
  );
};

export default LoginPage;
