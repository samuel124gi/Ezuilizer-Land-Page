import Header from "../Header";
import {
  Image,
  ImageContainer,
  MainContainer,
  InnerContainer,
  TextContainer,
  TopTextContainer,
  Heading,
  Text,
} from "./styles";
import background from "../../../assets/images/bg-main-desktop.png";

const Hero = () => {
  return (
    <MainContainer>
      <Header />
      <InnerContainer>
        <ImageContainer>
          <Image src={background} />
        </ImageContainer>
        <TextContainer>
          <TopTextContainer>
            <Heading>We make your music sound extraordinary</Heading>
            <Text>
              A system audio equalizer specifically designed for Android and
              iOS. Freely tune the way your music sounds with a professional
              grade parametric EQ & volume mixer. Control bass, mids, treble,
              gain control, reverb, and more!
            </Text>
          </TopTextContainer>
        </TextContainer>
      </InnerContainer>
    </MainContainer>
  );
};

export default Hero;
