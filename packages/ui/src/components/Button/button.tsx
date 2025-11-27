import { Button as AntButton, ButtonProps } from "antd";

type Props = ButtonProps & {
  label: string;
};

const Button = ({ label, className, ...rest }: Props) => {
  return (
    <>
      <AntButton {...rest} className={className}>
        {label}
      </AntButton>
      <p className="text-red-900 text-9xl"> sdbgjshg</p>
    </>
  );
};

export default Button;
