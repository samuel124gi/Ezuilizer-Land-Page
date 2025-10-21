import { InnerContainer, MainContainer } from "./styles";

import Hero from "./Hero";
import Card from "./SecondContainer";
import Footer from "./Footer";
const Main = () => {
  return (
    <MainContainer>
      <InnerContainer>
        <Hero />
        <Card />
        <Footer />
      </InnerContainer>
    </MainContainer>
  );
};

export default Main;
