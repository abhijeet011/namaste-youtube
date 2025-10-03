import React from 'react';

const Button = ({ name }) => {
  const style =
    name === 'All'
      ? 'bg-gray-900 text-white hover:bg-gray-700'
      : 'bg-gray-100 text-gray-800 hover:bg-gray-200';
  const baseStyle =
    'px-4 py-2 m-2 text-sm font-medium whitespace-nowrap rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500';
  return <button className={`${baseStyle} ${style}`}>{name}</button>;
};

export default Button;
