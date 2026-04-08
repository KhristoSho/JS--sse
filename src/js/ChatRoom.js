export default class ChatRoom {
  constructor(root, render, service) {
    this.root = root;
    this.render = render;
    this.service = service;
    this.userId = null;
    this.userName = null;
  }

  init() {
    this.renderStartForm();
    this.addListenerOnUnload();
  }

  renderStartForm() {
    document.addEventListener("DOMContentLoaded", () => {
      this.render.renderStartForm(this.root);
      this.addListenerOnStartForm();
    });
  }

  addListenerOnStartForm() {
    const form = this.root.querySelector(".start__form");

    if (!form) return;

    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      const formData = new FormData(form);
      const userData = {
        name: formData.get("name"),
      };

      const result = await this.service.addUser(userData);

      if (result.status === "ok") {
        this.userId = result.user.id;
        this.userName = result.user.name;

        this.service.startWebSocket();
        this.addWebSocket();

        this.render.renderChat(this.root);
        this.addListenerOnChatForm();
      }

      if (result.status === "error") {
        this.render.renderError(this.root, result.message);
      }
    });
  }

  addListenerOnChatForm() {
    const form = this.root.querySelector(".message-form");

    if (!form) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const formData = new FormData(form);
      const body = {
        type: "send",
        message: formData.get("message"),
        user: {
          id: this.userId,
          name: this.userName,
        },
      };

      this.service.ws.send(JSON.stringify(body));
      form.reset();
    });
  }

  addListenerOnUnload() {
    window.addEventListener("beforeunload", () => {
      const body = {
        type: "exit",
        message: "",
        user: {
          id: this.userId,
          name: this.userName,
        },
      };
      this.service.ws.send(JSON.stringify(body));
    });
  }

  addWebSocket() {
    this.service.ws.addEventListener("open", () => {
      console.log("Соединение с сервером открыто");
    });

    this.service.ws.addEventListener("close", () => {
      console.log("Соединение с сервером закрыто");
    });

    this.service.ws.addEventListener("error", () => {
      console.log("Ошибка соединения с сервером");
    });

    this.service.ws.addEventListener("message", (e) => {
      console.log("Сообщение от сервера");

      const data = JSON.parse(e.data);

      if (data.type === "send") {
        this.render.renderNewMessage(this.root, data, this.userId);
      }

      if (data.type === "exit") {
        this.removeUser(this.root, data);
      }

      if (!data.type) {
        this.render.renderUsers(this.root, data, this.userId);
      }
    });
  }
}
