import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Sidebar from "./components/Sidebar";
import CreatePost from "./components/CreatePost";
import Postlist from "./components/PostList";

import { useState } from "react";
import PostListProvider from "./store/Post-List-store";

function App() {

  const [selectedtab, setselectedtab] = useState("Home");

  return (
    <PostListProvider>

      <div className="d-flex vh-100">

        {/* Sidebar */}
        <Sidebar
          className="vh-100"
          selectedtab={selectedtab}
          setselectedtab={setselectedtab}
        />

        {/* Main Content */}
        <div className="content w-100 d-flex flex-column ">

          <Header />
<div className="maincontent overflow-auto">
   {/* Scrollable Post Area */}
          <div className="flex-grow-1  p-3">
            {selectedtab === "Home" ? <Postlist /> : <CreatePost />}
          </div>

          <Footer />

        </div></div>
         

      </div>

    </PostListProvider>
  );
}

export default App;