import styled from "@emotion/styled";
import { ButtonVariant } from "../../../types/components";
import colors from "../../../styles/colors";
export const StyledButton = styled.button<{ variant: ButtonVariant }>`
  padding: 12px 32px;
  border-radius: 12px;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  gap: 10px;
  width: 100%;
  color: ${colors.white};
  ${({ variant }) =>
    variant === "primary" &&
    `
    background-color : ${colors.black};

    &:hover{
    color: ${colors.black};
    background-color : ${colors.primary01};
    }
  `}
  ${({ variant }) =>
    variant === "secondary" &&
    `
    background : ${colors.white};
    color: ${colors.black};
      &:hover{
    color: ${colors.black};
    background-color : ${colors.secondary02};
    }
  `};
`;
