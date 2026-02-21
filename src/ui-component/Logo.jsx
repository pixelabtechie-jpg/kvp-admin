import kvpLogo from "../assets/images/kvp-logo-1.png";

export default function Logo() {
  return (
    <div
      style={{
        backgroundColor: "#800020",
        borderRadius: 4,
        padding: 4,
        paddingLeft:10,
        paddingRight:10,
        display: "inline-block" 
      }}
      
    >
      <img src={kvpLogo} alt="kvp" width="100" />
    </div>
  );
}
