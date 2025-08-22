import { Footer, FooterBrand, FooterCopyright, FooterDivider, FooterLink, FooterLinkGroup } from "flowbite-react";
import { Link } from "react-router-dom";

export default function AppFoot() {
  return (
    <Footer container className="rounded-none">
      <div className="w-full text-center">
        <div className="w-full justify-between sm:flex sm:items-center sm:justify-between">
          <FooterBrand
            
            src="https://flowbite.com/docs/images/logo.svg"
            alt="Flowbite Logo"
            name="Flowbite"
          />
          <FooterLinkGroup>
            <FooterLink as={Link} to="/">Home</FooterLink>
            <FooterLink as={Link} to="/profile">Profile</FooterLink>
            <FooterLink as={Link} to="/login">Login</FooterLink>
            <FooterLink as={Link} to="/register">Register</FooterLink>
          </FooterLinkGroup>
        </div>
        <FooterDivider />
        <FooterCopyright  by="Mohamed Nasser" year={2025} />
      </div>
    </Footer>
  );
}
