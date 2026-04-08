import ChatRoom from "./ChatRoom";
import ChatRoomRender from "./ChatRoomRender";
import ChatRoomService from "./ChatRoomService";

const root = document.getElementById("root");
const url = "http://localhost:3000";
const urlWS = "ws://localhost:3000/ws";

const chatRoomRender = new ChatRoomRender();
const chatRoomService = new ChatRoomService(url, urlWS);
const chatRoom = new ChatRoom(root, chatRoomRender, chatRoomService);

chatRoom.init();
