import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { Button as AntButton } from "antd";
const Button = ({ label, className, ...rest }) => {
    return (_jsxs(_Fragment, { children: [_jsx(AntButton, { ...rest, className: className, children: label }), _jsx("p", { className: "text-red-900 text-9xl", children: " sdbgjshg" })] }));
};
export default Button;
