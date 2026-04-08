export default class ChatRoomService {
  constructor(url, urlWS) {
    this.url = url;
    this._urlWS = urlWS;
    this.ws = null;
  }

  async addUser(userData) {
    const url = this.url + "/new-user";
    const data = {
      method: "POST",
      body: JSON.stringify(userData),
      headers: {
        "Content-Type": "application/json",
      },
    };

    const request = await fetch(url, data);
    const result = await request.text();

    return JSON.parse(result);
  }

  startWebSocket() {
    this.ws = new WebSocket(this._urlWS);
  }
}
