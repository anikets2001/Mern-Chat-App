import React, { useEffect, useRef } from "react";
import assets, { messagesDummyData } from "../assets/assets";
import { formatMessageTime } from "../lib/utils";

const ChatContainer = ({ selectedUser, setSelectedUser }) => {
  const scrollEnd = useRef();

  useEffect(() => {
    if (scrollEnd.current) {
      scrollEnd.current.scrollIntoView({ behavior: "smooth" });
    }
  });

  return selectedUser ? (
    <div className="h-full overflow-scroll relative backdrop-blur-lg">
      {/* header */}
      <div
        style={{ padding: "12px 0px", margin: "0px 16px" }}
        className="flex items-center gap-3 border-b border-stone-500"
      >
        <img
          src={assets?.profile_martin}
          alt="user-profile"
          className="w-8 rounded-full"
        />
        <p className="flex-1 text-lg text-white flex items-center gap-2">
          Martin Johnson
          <span className="w-2 h-2 rounded-full bg-green-500"></span>
        </p>
        <img
          onClick={() => setSelectedUser(false)}
          src={assets.arrow_icon}
          alt="user-profile"
          className="md:hidden max-w-7"
        />
        <img
          src={assets.help_icon}
          alt="help-icon"
          className="max-md:hidden max-w-5"
        />
      </div>
      {/* Chat Section */}
      <div
        style={{ padding: "12px", paddingBottom: "24px" }}
        className="flex flex-col h-[calc(100%-120px)] overflow-y-scroll"
      >
        {messagesDummyData.map((msg, index) => (
          <div
            key={index}
            className={`flex gap-2 items-end justify-end ${
              msg.senderId !== "680f50e4f10f3cd28382ecf9"
                ? "flex-row-reverse"
                : ""
            }`}
          >
            {msg.image ? (
              <img
                style={{ marginBottom: "32px" }}
                src={assets.img1}
                alt="message-image"
                className="max-w-[230px] border border-gray-700 rounded-lg overflow-hidden"
              />
            ) : (
              <p
                style={{ margin: "12px", padding: "8px" }}
                className={`max-w-[200px] md:text-sm font-light rounded-lg break-all bg-violet-500/30 text-white ${
                  msg.senderId === "680f50e4f10f3cd28382ecf9"
                    ? "rounded-br-none"
                    : "rounded-bl-none"
                }`}
              >
                {msg?.text}
              </p>
            )}
            <div className="text-center text-xs">
              <img
                src={
                  msg.senderId === "680f50e4f10f3cd28382ecf9"
                    ? assets.avatar_icon
                    : assets.profile_martin
                }
                alt=""
                className="w-7 rounded-full"
              />
              <time className="text-gray-500">
                {formatMessageTime(msg.createdAt)}
              </time>
            </div>
          </div>
        ))}
        <div ref={scrollEnd}></div>
      </div>
      {/* send message section */}
      <div
        style={{ padding: "12px" }}
        className="absolute bottom-0 left-0 right-0 flex items-center gap-3"
      >
        <div style={{padding: '12px'}} className="flex-1 flex items-center bg-gray-100/12 rounded-full">
          <input type="text" placeholder="send a message" className="flex-1 text-sm p-3 border-none rounded-lg outline-none text-white placeholder-gray-400"/>
          <input type="file" id="image" accept="image/png, image/jpg" hidden />
          <label htmlFor="image">
            <img style={{marginRight: '8px'}} src={assets.gallery_icon} alt="" className="w-5 cursor-pointer"/>
          </label>
        </div>
        <img src={assets.send_button} alt="" className="w-7 cursor-pointer" />
      </div>
    </div>
  ) : (
    <div className="flex flex-col items-center justify-center gap-2 text-gray-500 bg-white/10 max-md:hidden">
      <img src={assets.logo_icon} alt="placeholder" className="max-w-16" />
      <p className="text-lg font-medium text-white">Chat anytime, anywhere</p>
    </div>
  );
};

export default ChatContainer;
