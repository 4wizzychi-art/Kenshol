import React, { useState } from "react";
import logo from "../images/logo.png";
import { IonIcon } from "@ionic/react";
import { menuOutline, closeOutline } from "ionicons/icons";
import { Link, Links } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className=" bg-white">
  
      <div className="container mx-auto px-4 flex items-center justify-between">
        <div>
          <img src={logo} alt="" />
        </div>

      
        <div className="hidden md:block">
          <ul className=" list-none flex justify-between gap-10">
            <li >
              <Link 
              className=" 
              block
              text-black
             cursor-pointer
            hover:text-cyan-600
             hover:bg-cyan-300/20
         px-2 py-2
          rounded-md
          transition duration-300
           ease-in-out
            " to="/">
               Home
              </Link>
            </li>

            <li
            >
            <Link 
              className="
              block
              text-black
             cursor-pointer
            hover:text-cyan-600
             hover:bg-cyan-300/20
         px-2 py-2
          rounded-md
          transition duration-300
           ease-in-out
            " to="/accommodation">
              Accommodation
            </Link>
            </li>

            <li>
           <Link  className="
           block
           text-black
             cursor-pointer
            hover:text-cyan-600
             hover:bg-cyan-300/20
         px-2 py-2
          rounded-md
          transition duration-300
           ease-in-out
            " to="/meeting">
              Meetings & Events
           </Link>

            </li>

            <li>
             <Link 
              className="
              block
              text-black
             cursor-pointer
            hover:text-cyan-600
             hover:bg-cyan-300/20
         px-2 py-2
          rounded-md
          transition duration-300
           ease-in-out
            " to= "/offers" >
              Offers
             </Link>
            </li>

            <li>
              <Link 
            className="
            block
            text-black
             cursor-pointer
            hover:text-cyan-600
             hover:bg-cyan-300/20
         px-2 py-2
          rounded-md
          transition duration-300
           ease-in-out
            " to="/gallery"  >
              Gallery
              </Link>
            </li>

            <li>
            <Link 
            className=" 
            block
            text-black
             cursor-pointer
            hover:text-cyan-600
             hover:bg-cyan-300/20
         px-2 py-2
          rounded-md
          transition duration-300
           ease-in-out
            " to="/about">
            About
           </Link>
            </li>

            <li
            >
             <Link 
              className="
              block
              text-black
             cursor-pointer
            hover:text-cyan-600
             hover:bg-cyan-300/20
         px-2 py-2
          rounded-md
          transition duration-300
           ease-in-out
            " to='/contact'>
              Contact
             </Link>
            </li>


          </ul>
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-3xl"
        >
          <IonIcon icon={isOpen ? closeOutline : menuOutline} />
        </button>
      </div>


      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          isOpen ? "max-h-96 mt-4" : "max-h-0"
        }`}
      >
    
        <ul className=" flex flex-col gap-2 px-4">
          <li >
            <Link  
              className=" 
              block
              text-black
             cursor-pointer
            hover:text-cyan-600
             hover:bg-cyan-300/20
         px-2 py-2
          rounded-md
          transition duration-300
           ease-in-out
            " to="/" >
            Home
            </Link>
          </li>

          <li>
          
<Link  
              className="
              block
              text-black
             cursor-pointer
            hover:text-cyan-600
             hover:bg-cyan-300/20
         px-2 py-2
          rounded-md
          transition duration-300
           ease-in-out
            " to="/accommodation" >
            Accommodation

</Link>           
          </li>

          <li>
            <Link className="
           block
           text-black
             cursor-pointer
            hover:text-cyan-600
             hover:bg-cyan-300/20
            px-2 py-2
          rounded-md
          transition duration-300
           ease-in-out
            " to="/meeting">
              Meetings & Events
            </Link>
          </li>

          <li>
            <Link 
              className="
              block
              text-black
             cursor-pointer
            hover:text-cyan-600
             hover:bg-cyan-300/20
         px-2 py-2
          rounded-md
          transition duration-300
           ease-in-out
            " to="/offers"   >
              Offers
              </Link> 
          </li>

          <li>
            <Link 
            className="
            block
            text-black
             cursor-pointer
            hover:text-cyan-600
             hover:bg-cyan-300/20
         px-2 py-2
          rounded-md
          transition duration-300
           ease-in-out
            " to="/gallery" >
            Gallery
            </Link>
          </li>

          <li>
           <Link 
            className=" 
            block
            text-black
             cursor-pointer
            hover:text-cyan-600
             hover:bg-cyan-300/20
         px-2 py-2
          rounded-md
          transition duration-300
           ease-in-out
            " to="/about">
            About
           </Link>
          </li>

          <li>
         <Link 
            className="text-black
             cursor-pointer
            hover:text-cyan-600
             hover:bg-cyan-300/20
         px-2 py-2
          rounded-md
          transition duration-300
           ease-in-out
            "
           to='/contact' >
            Contact
         </Link>
          </li>


        </ul>

      </div>
    </div>
  );
};

export default Navbar;
