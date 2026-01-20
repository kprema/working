import Form from './Form';

const USBInterview = () => {
    const handleGetData = (data) => {
        console.log("Data received in USBInterview:", data);
    }
  return (
    <div>
      <Form onSubmit={handleGetData}/>
    </div>
  );
};

export default USBInterview;
