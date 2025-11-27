import { jsx as _jsx } from "react/jsx-runtime";
import { Input as InputComponent } from "antd";
const Input = () => {
    return (_jsx("div", { children: _jsx(InputComponent, { placeholder: "Basic usage" }) }));
};
export default Input;
