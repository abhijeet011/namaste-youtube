const Comment = ({ data }) => {
  const { name, text, replies } = data;
  return (
    <div className="px-1 flex  bg-gray-200 rounded-lg items-center gap-2">
      <img
        alt="user"
        src="https://cdn-icons-png.flaticon.com/128/3177/3177440.png"
        className="w-7 h-7  "
      />
      <div>
        <p className="font-semibold ">{name}</p>
        <p className="text-gray-600 text-sm">{text}</p>
      </div>
    </div>
  );
};

export default Comment;
