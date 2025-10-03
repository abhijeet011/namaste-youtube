const Demo2 = () => {
  let x = 10;
  return (
    <div className="m-4 p-2 bg-slate-50 border border-black w-96 h-96">
      <div>
        <button className="bg-green-100 m-4 p-2" onClick={() => x + 1}>
          Increase x
        </button>
        <span className="text-xl">Let = {x}</span>
      </div>
    </div>
  );
};

export default Demo2;
