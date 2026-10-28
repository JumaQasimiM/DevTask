import type { LoginProps } from "../type";

function LoginForm({
  username,
  password,
  onUsernameChange,
  onPasswordChange,
  onlogin,
}: LoginProps) {
  return (
    <form onSubmit={onlogin} className="w-1/2 border">
      <div>
        <label htmlFor="username">Benuztname</label>
        <input
          id="username"
          type="text"
          value={username}
          onChange={onUsernameChange}
          placeholder="Benuztname eingeben"
        />
      </div>
      <div>
        <label htmlFor="password">Password </label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={onPasswordChange}
          placeholder="Password eingeben"
        />
      </div>

      {/* login btn */}

      <button type="submit">Anmelden</button>
    </form>
  );
}

export default LoginForm;
