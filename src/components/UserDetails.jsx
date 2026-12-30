
export const UserDetails = ({ name, isOnline, hideOffline }) => {
  // Hide offline users
  if (hideOffline && !isOnline) {
    return null;
  }

  // ==========================================
  // APPROACH 1: Using IF - ELSE
  // ==========================================

  // if (isOnline) {
  //   return (
  //     <div>
  //       <h3>{name}</h3>
  //       <span>🟢 Online</span>
  //       <p>Available for Chat</p>
  //       <button>Send Message</button>
  //     </div>
  //   );
  // } else {
  //   return (
  //     <div>
  //       <h3>{name}</h3>
  //       <span>🔴 Offline</span>
  //       <p>Not Available</p>
  //       <small>Check Back Later</small>
  //     </div>
  //   );
  // }


  // ==========================================
  // APPROACH 2: Using TERNARY OPERATOR
  // ==========================================

  // return (
  //   <div>
  //     <h3>{name}</h3>
  //     <span>{isOnline ? "🟢 Online" : "🔴 Offline"}</span>
  //     <p>{isOnline ? "Available for Chat" : "Not Available"}</p>
  //
  //     {isOnline ? (
  //       <button>Send Message</button>
  //     ) : (
  //       <small>Check Back Later</small>
  //     )}
  //   </div>
  // );


  // ==========================================
  // APPROACH 3: Using LOGICAL AND (&&) OPERATOR
  // ==========================================

  // return (
  //   <div>
  //     <h3>{name}</h3>
  //
  //     {isOnline && (
  //       <>
  //         <span>🟢 Online</span>
  //         <p>Available for Chat</p>
  //         <button>Send Message</button>
  //       </>
  //     )}
  //
  //     {!isOnline && (
  //       <>
  //         <span>🔴 Offline</span>
  //         <p>Not Available</p>
  //         <small>Check Back Later</small>
  //       </>
  //     )}
  //   </div>
  // );


  // ==========================================
  // APPROACH 4: Using VARIABLES (Element Variables)
  // ==========================================

  // let status;
  // let message;
  // let action;
  //
  // if (isOnline) {
  //   status = <span>🟢 Online</span>;
  //   message = <p>Available for Chat</p>;
  //   action = <button>Send Message</button>;
  // } else {
  //   status = <span>🔴 Offline</span>;
  //   message = <p>Not Available</p>;
  //   action = <small>Check Back Later</small>;
  // }
  //
  // return (
  //   <div>
  //     <h3>{name}</h3>
  //     {status}
  //     {message}
  //     {action}
  //   </div>
  // );
};
