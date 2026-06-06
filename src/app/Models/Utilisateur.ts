import { Role } from "./Role";

export class Utilisateur {
    id: number;
    username: string;
    email: string;
    password: string;
    phone:number;
    roles: Role[];
    image: string;
    constructor(id: number, username: string, email: string, password: string,
       roles: Role[], image:string,phone:number
        ) {
      this.id = id;
      this.username = username;
      this.email = email;
      this.password = password;
      this.roles = roles;
      this.image = image ;
      this.phone = phone;
   
    }
  }
  