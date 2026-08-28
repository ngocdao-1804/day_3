import {useState} from 'react';
import {useEffect} from 'react';
import Card from './Card';
import Button from './Button';
function  App () {
  const [name, setName] = useState('John Doe');
  const [tempName, setTempName] = useState(name);

  const handleChangeName = () => {
    if (tempName.trim() === '') { 
      // tránh việc người dùng lỡ tay xóa hết tên và nhấn nút, sẽ báo lỗi
      alert('Tên không được để trống!');
      return;
    }
    setName(tempName);
    alert(`Đã thay đổi tên thành: ${tempName}`);
    setTempName(''); // Reset tempName after changing the name
  };

  return (
    <div style = {{ padding: '20px', border: '1px solid #ccc' }}>
      <h1>Welcome to My App</h1>
    <Card>
      <h2>ID: 123</h2>
      <h3>Name: {name}</h3>
      <input 
        type="text" 
        value={tempName} 
        onChange={(e) => setTempName(e.target.value)} 
      />
      <Button onClick={handleChangeName} variant="danger">
        {/* 
        variant để chỉ định kiểu button ví dụ như là "dangerous", "primary", "secondary"<div className="
        primary là để 
        secondary:
        dangerous: 
        */}
        Change into New Name
      </Button>
    </Card>
    </div>
  );
}

export default App;