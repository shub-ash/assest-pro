import { ButtonProps } from "antd";
type Props = ButtonProps & {
    label: string;
};
declare const Button: ({ label, className, ...rest }: Props) => import("react/jsx-runtime").JSX.Element;
export default Button;
