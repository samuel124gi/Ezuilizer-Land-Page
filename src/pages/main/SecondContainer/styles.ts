import styled from "@emotion/styled";
import colors from "../../../styles/colors";

export const MainContainer = styled.div`
  width: 1100px;
  position: relative;
  max-width: 1100px;
  margin: 0px auto;
  height: 600px;
  display: flex;
  border-radius: 10px;
  justify-content: center;
  background-color: ${colors.black};
`;

export const ImageContainer = styled.div`
  top: -150px;
  position: absolute;
  left: 80px;
  object-fit: cover;
`;
export const Card = styled.div`
  display: flex;
  flex-direction: column;
  top: 90px;
  padding: 56px;
  justify-content: space-between;
  gap: 24px;
  position: relative;
  border-radius: 16px;
  position: absolute;
  width: 450px;
  overflow: hidden;
  right: 70px;
  z-index: 11;
  background-color: ${colors.secondary01};
`;
export const TopCard = styled.div`
  display: flex;
  gap: 24px;
  flex-direction: column;
`;
export const PriceContainer = styled.div`
  display: flex;
  gap: 16px;
  align-items: center;
`;

export const Price = styled.h1`
  font-size: 64px;
  line-height: 110%;
  font-weight: bold;
  color: ${colors.black};
`;

export const Duration = styled.p`
  font-size: 20px;
  line-height: 150%;
  font-weight: 300;
  color: ${colors.black};
`;
export const Heading = styled.h1`
  font-size: 40px;
  line-height: 110%;
  font-weight: bold;
  color: ${colors.black};
`;
export const Text = styled.p`
  font-size: 20px;
  line-height: 150%;
  letter-spacing: 0px;
  color: ${colors.black};
`;
export const ButtonText = styled.p`
  font-size: 18px;
  font-weight: bold;
  line-height: 150%;
  letter-spacing: 0px;
`;
export const ButtonContainer = styled.div`
  display: flex;
  gap: 16px;
  flex-direction: column;
  align-items: center;
`;
