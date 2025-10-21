import { ImageContainer, InnerContainer, MainContainer } from "./styles";
import Logo from "../../../assets/icons/logo.svg";

import Second from "../../../assets/icons/bg-pattern-1.svg";
const Header = () => {
  return (
    <>
      <MainContainer>
        <InnerContainer>
          <Logo />
          <ImageContainer>
            <Second />
          </ImageContainer>
        </InnerContainer>
      </MainContainer>
    </>
  );
};

export default Header;
