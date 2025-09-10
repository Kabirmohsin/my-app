import React from 'react'
import SideBar from "./components/sidebar/SideBar";
import Main from "./components/main/Main";
import ContextProvider from "./context/Context";


const Career = () => {
    return (
        <div style={{display:'flex', width: "100%"}}>
            <ContextProvider>
                <SideBar />
                <Main />
            </ContextProvider>
        </div>
    )
}

export default Career
