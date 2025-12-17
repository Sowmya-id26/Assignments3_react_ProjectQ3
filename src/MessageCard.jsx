import React from "react";
function MessageCard(props){
    return(
        <>
        <h2 className="box">{props.title}</h2>
        <p>{props.message}</p>

        </>
        
    );
}
export default MessageCard;