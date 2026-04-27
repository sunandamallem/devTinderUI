import React, { useEffect } from "react";
import NavBar from "./NavBar";
import { Outlet, useNavigate } from "react-router-dom";
import Footer from "../components/Footer";
import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { addUser } from "../utils/userSlice";

const Body = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const userData = useSelector((store) => store.user);
  const fetchUser = async () => {
    if (userData) return;

    try {
      const res = await axios.get(BASE_URL + "/profile/view", {
        withCredentials: true,
      });

      console.log("User fetched:", res.data);
      dispatch(addUser(res.data));
    } catch (err) {
      const status = err.response?.status;

      if (status === 401 || status === 400) {
        navigate("/login");
      }

      console.log("Fetch user error:", err.response?.data || err);
    }
  };

  //when component is loaded fetch the user
  useEffect(() => {
    fetchUser();
  }, []);
  return (
    <div className="flex flex-col min-h-screen">
      <NavBar />

      {/* Main content grows */}
      <div className="flex-grow">
        <Outlet />
      </div>

      <Footer className="bg-neutral text-neutral-content items-center p-4" />
    </div>
  );
};

export default Body;
