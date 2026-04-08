export default class ChatRoomRender {
  renderStartForm(root) {
    const html = `
      <form class="start__form form">
        <label for="name" class="start__title">Выберите псевдоним</label>
        <input type="text" name="name" id="name" placeholder="Enter your's name..." class="form__input-name" required></input>
        <button type="submit" class="form__btn-submit">Продолжить</button>
      </form>
    `;
    root.innerHTML = html;
  }

  renderChat(root) {
    const html = `
      <div class="app">
        <aside class="sidebar">
          <ul class="user-list"></ul>
        </aside>
        <main class="chat-window">
          <div class="messages-container"></div>
          <form class="message-form">
            <input name="message" type="text" class="message-form__input" placeholder="Введите сообщение..." required>
            <button type="submit" class="message-form__button">➤</button>
          </form>
        </main>
      </div>
    `;
    root.innerHTML = html;
  }

  renderNewMessage(root, data, ownId) {
    const messageList = root.querySelector(".messages-container");
    const userMessage = document.createElement("div");

    userMessage.classList.add(
      "chat-message",
      data.user.id === ownId
        ? "chat-message--outgoing"
        : "chat-message--incoming",
    );

    userMessage.innerHTML = `
      <div class="chat-message__header">
        <span class="chat-message__author">${data.user.name}</span>
        <span class="chat-message__time">${this._getCurrentDateTime()}</span>
      </div>
      <p class="chat-message__text">${data.message}</p>
    `;
    messageList.append(userMessage);
  }

  renderUsers(root, users, ownId) {
    const userList = root.querySelector(".user-list");
    userList.innerHTML = "";

    users.forEach((user) => {
      const userItem = document.createElement("li");
      userItem.classList.add("user-list__item");

      let name = user.name;

      if (user.id === ownId) {
        userItem.classList.add("user-list__item--active");
        name = name + " (You)";
      }

      userItem.innerHTML = `
      <div class="user-avatar"></div>
      <span class="user-name" id="${user.id}">${name}</span>
      `;
      userList.append(userItem);
    });
  }

  removeUser(root, id) {
    const user = root.getElementById(id);
    user.remove();
  }

  renderError(root, message) {
    const text = document.createElement("div");

    text.classList.add("error");
    text.textContent = message;
    root.append(text);
  }

  _getCurrentDateTime() {
    const now = new Date();

    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const year = now.getFullYear();

    return `${hours}:${minutes} ${day}.${month}.${year}`;
  }
}
