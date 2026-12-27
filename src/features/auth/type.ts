// anmelde  eingenschaften

export interface LoginProps {
  // Der Benutzername muss ein String sein.
  username: string;
  //   Das Passwort muss ein String sein
  password: string;

  onUsernameChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onPasswordChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onLogin: (e: React.SubmitEvent<HTMLFormElement>) => void;
}

// users

export interface Users {
  id: string;
  name: string;
  email: string;
  role: string;
}
