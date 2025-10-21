import Logo from "../../../assets/icons/logo.svg";
import Facebook from "../../../assets/icons/icon-facebook.svg";
import Instagram from "../../../assets/icons/icon-instagram.svg";
import Twitter from "../../../assets/icons/icon-twitter.svg";
import {
  ContactContainer,
  Email,
  ImagesContainer,
  InnerContainer,
  MainContainer,
  Text,
} from "./styles";

const Footer = () => {
  return (
    <MainContainer>
      <InnerContainer>
        <Logo />
        <ContactContainer>
          <Text>All rights reserved © Equalizer 2021</Text>
          <Text>
            Have any problems? Contact us via social media or email us at{" "}
          </Text>
          <Email>equalizer@example.com</Email>
        </ContactContainer>
        <ImagesContainer>
          <Facebook /> <Instagram />
          <Twitter />
        </ImagesContainer>
      </InnerContainer>
    </MainContainer>
  );
};

export default Footer;
