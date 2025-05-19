export class JwtResponse {
    type: string;
    access_token: string;
  
    constructor(type: string, access_token: string) {
      this.type = type;
      this.access_token = access_token;
    }
  }
  