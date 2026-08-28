// Button.jsx
function Button({ children, onClick, variant = 'primary' }) {
  // Dựa vào giá trị variant truyền vào để gán màu tương ứng
  const buttonStyle = {
    padding: '8px 16px',
    border: 'none',
    borderRadius: '4px',
    color: 'white',
    cursor: 'pointer',
    backgroundColor: 
      variant === 'danger' ? 'red' : 
      variant === 'secondary' ? 'gray' : 'blue' // Mặc định primary là xanh dương
  };

  return (
    <button style={buttonStyle} onClick={onClick}>
      {children}
    </button>
  );
}

export default Button;