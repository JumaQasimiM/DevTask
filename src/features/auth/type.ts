// anmelde  eingenschaften

export interface LoginProps {
  // Der Benutzername muss ein String sein.
  username: string;
  //   Das Passwort muss ein String sein
  password: string;

  onlogin: () => void;
}
