import {
  Heading,
  Card,
  MainContainer,
  Text,
  TopCard,
  ImageContainer,
  PriceContainer,
  Price,
  Duration,
  ButtonContainer,
  ButtonText,
} from "./styles";
import Background from "../../../assets/icons/bg-pattern-2.svg";
import Phone from "../../../assets/icons/phone.svg";
import Button from "../Button";
import Andriod from "../../../assets/icons/icon-android.svg";
import Apple from "../../../assets/icons/icon-apple.svg";

const SecondContainer = () => {
  return (
    <MainContainer>
      <Background />
      <ImageContainer>
        <Phone />
      </ImageContainer>
      <Card>
        <TopCard>
          <Heading>Premium EQ</Heading>
          <Text>
            Get expert-level control with a robust equalizer, volume mixer, and
            spatial audio. Take your listening experience to a whole new level
            and access all our incredible features!
          </Text>
        </TopCard>
        <PriceContainer>
          <Price>$4</Price>
          <Duration>/ month</Duration>
        </PriceContainer>
        <ButtonContainer>
          <Button variant="primary">
            <Apple />
            <ButtonText>ios Download</ButtonText>
          </Button>
          <Button variant="secondary">
            <Andriod />
            <ButtonText>Android Download</ButtonText>
          </Button>
        </ButtonContainer>
      </Card>
    </MainContainer>
  );
};

export default SecondContainer;
