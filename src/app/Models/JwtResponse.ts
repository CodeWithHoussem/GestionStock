export class JwtResponse {
    id: number;
    username: string;
    email: string;
    roles: string[];
    jwt: string;

  
    constructor(id: number, username: string, email: string, roles: string[], jwt: string ) {
      this.id = id;
      this.username = username;
      this.email = email;
      this.roles = roles;
      this.jwt = jwt;

    }
  }
  