import { useEffect, useState } from 'react';
import ChatMessage from './ChatMessage';
import { useDispatch, useSelector } from 'react-redux';
import { addMessage } from '../utils/chatSlice';
import { generateRandomName, makeRandomMessage } from '../utils/helper';

const LiveChat = () => {
  const [liveMessage, setLiveMessage] = useState('');
  const dispatch = useDispatch();
  const messages = useSelector((store) => store.chat.messages);
  useEffect(() => {
    const i = setInterval(() => {
      dispatch(
        addMessage({
          name: generateRandomName(),
          message: makeRandomMessage(20) + '🚀',
        })
      );
    }, 10000);
    return () => clearInterval(i);
  }, []);
  return (
    <>
      <div className="flex flex-col-reverse h-[600px] ml-2 p-2 border border-black bg-slate-100 rounded-lg overflow-y-scroll ">
        <div>
          {messages.map((message, index) => (
            <ChatMessage
              key={index}
              name={message.name}
              message={message.message}
            />
          ))}
        </div>
      </div>
      <form
        className="w-full p-2 ml-2 border border-black "
        onSubmit={(e) => {
          e.preventDefault();
          console.log(liveMessage);
          dispatch(
            addMessage({ name: 'Abhijeet kumar', message: liveMessage })
          );
        }}
      >
        <input
          type="text"
          name=""
          id=""
          className="w-96 px-2"
          value={liveMessage}
          onChange={(e) => setLiveMessage(e.target.value)}
        />
        <button className="px-2 mx-4 bg-green-100">Send</button>
      </form>
    </>
  );
};

export default LiveChat;
