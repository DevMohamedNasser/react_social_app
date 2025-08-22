import {
  Avatar,
  Dropdown,
  DropdownDivider,
  DropdownHeader,
  DropdownItem,
  Navbar,
  NavbarBrand,
  NavbarCollapse,
  NavbarLink,
  NavbarToggle,
} from "flowbite-react";
import { useContext } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { AuthContext } from "../../Context/AuthContext";

export default function AppNav() {
  const navigate = useNavigate();
  const { token, setToken, userData } = useContext(AuthContext);
  // console.log(userData);

  function handleSignOut() {
    localStorage.removeItem("token");
    setToken(null);
    navigate("/login");
  }

  return (
    <Navbar>
      <NavbarBrand as={Link} to={"/"}>
        <span className="logo self-center whitespace-nowrap text-xl font-semibold dark:text-white">
          Kudo 
        </span>
      </NavbarBrand>
      <div className="flex md:order-2">
        <Dropdown
          arrowIcon={false}
          inline
          label={
            <Avatar 
              alt="User settings"
              // img={userData?.photo? userData.photo : "https://flowbite.com/docs/images/people/profile-picture-5.jpg"}
              img={userData?.photo}
              rounded
              className="cursor-pointer"
            />
          }
          >
          {token ? (
            <>
              {userData &&  <DropdownHeader>
                <span className="block text-sm">{userData.name}</span>
                <span className="block truncate text-sm font-medium">
                  {userData.email}
                </span>
              </DropdownHeader>}
             
             
              <DropdownItem as={Link} to="/profile">
                Profile
              </DropdownItem>
              <DropdownDivider />
              <DropdownItem as="button" onClick={handleSignOut} to="">
                Sign out
              </DropdownItem>
            </>
          ) : (
            <>
              <DropdownItem as={Link} to="/login">
                Login
              </DropdownItem>
              <DropdownItem as={Link} to="/register">
                Register
              </DropdownItem>
            </>
          )}
        </Dropdown>
        {/* {token && <NavbarToggle />} */}
      </div>


      

      {/* {token && (
        <NavbarCollapse>
          <NavbarLink as={NavLink} to="/" >
            Home
          </NavbarLink>
          <NavbarLink as={NavLink} to="/posts">
            Posts
          </NavbarLink>
        </NavbarCollapse>
      )} */}
    </Navbar>
  );
}
