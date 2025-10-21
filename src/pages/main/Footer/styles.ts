import styled from "@emotion/styled";
import colors from "../../../styles/colors";

export const MainContainer = styled.div`
  width: 100%;
  padding: 20px 0px;
  background: "#FAFAFA";
`;

export const InnerContainer = styled.div`
  display: flex;
  width: 1100px;
  max-width: 1100px;
  margin: auto;
  justify-content: space-between;
  align-items: center;
`;

export const ContactContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  color: ${colors.black};
`;

export const Text = styled.small`
  font-size: 16px;
  line-height: 26px;
  letter-spacing: 0px;
  color: ${colors.black};
`;

export const Email = styled.p`
  font-size: 16px;
  line-height: 26px;
  letter-spacing: 0px;
  color: ${colors.black};
  font-weigth: bold;
`;

export const ImagesContainer = styled.div`
  display: flex;
  gap: 32px;
  align-items: center;
`;
