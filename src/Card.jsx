function Card({ children }) {
    return (
        <div style={{ padding: '10px', border: '1px solid #ccc', marginTop: '10px' }}>
            {children}
        </div>
    );
}
export default Card;