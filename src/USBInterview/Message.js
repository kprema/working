import React from 'react';

const Message = (props) => {
  return (
    <div>
      <h3 className="text-center message" data-testid='message'>{props}</h3>
    </div>
  );
};

export default Message;
