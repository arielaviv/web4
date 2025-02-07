import "./ErrorMessage.css";

interface ErrorMessageProps {
  message: string;
}

const ErrorMessage = ({ message }: ErrorMessageProps) => {
  return (
    <div className="error-message-container">
      <p className="error-message">{message}</p>
    </div>
  );
};

export default ErrorMessage;
