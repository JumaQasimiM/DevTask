import { useState } from "react";
import LoginForm from "../features/auth/components/LoginForm";

const LoginPage = () => {
  const [usernmae, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const handleLogin = () => {
    return;
  };
  return (
    <main className="">
      {/* login form */}
      <LoginForm
        username={usernmae}
        password={password}
        onUsernameChange={(e) => setUsername(e.target.value)}
        onPasswordChange={(e) => setPassword(e.target.value)}
        onlogin={handleLogin}
      />
    </main>
  );
};

export default LoginPage;
