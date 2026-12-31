import "../Alert.css";



export const Alert = ({ children }) => {
  //   return (
  //     <div
  //       style={{
  //         backgroundColor: "#10b981",
  //         color: "black",
  //         padding: "16px",
  //         borderRadius: "8px",
  //         marginBottom: "16px",
  //       }}
  //     >
  //       {" "}
  //       {children}{" "}
  //     </div>
  //   );



  return <div className="alert"> {children} </div>;
};


// export const Alert = ({ children, type = "success" }) => {
//   return <div className={`${styles.alert} ${styles[type]}`}>{children}</div>;
// };