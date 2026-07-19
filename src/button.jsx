function Button({ text, color="blue", onClick }) {
  return (
    <button 
      onClick={onClick}   
       
      style={{ 
        padding: "10px 20px", 
        margin: "10px", 
        backgroundColor: color,
        color: "white",
        border: "none",
        borderRadius: "5px",
        cursor: "pointer"
      }}
    >
      {text}
    </button>
  )
}


function Card({ title, description }) {
  return (
    <div style={{
      border: "1px solid #ccc",
      padding: "20px",
      margin: "15px",
      borderRadius: "8px",
      width: "300px",
      display: "inline-block"
    }}>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  )
}

export default Button


export { Card }