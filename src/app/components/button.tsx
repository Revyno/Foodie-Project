"use client";

type ButtonProps = {
  text: string;
  name: string;
  age: number;
  role: string;
};

export default function Button({ text, name, age, role }: ButtonProps) {
  return (
    <>
      <h1>{name}</h1>
      <p>{age}</p>
      <button
        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        onClick={() => console.log("click")}
      >
        Button
      </button>
      ;
    </>
  );
}
