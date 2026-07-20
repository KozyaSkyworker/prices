import { FC } from "react";
import { Text, TouchableOpacity, TouchableOpacityProps } from "react-native";

import styles from './styles';

interface IProps extends TouchableOpacityProps {
    text: string;
    variant?: 'default' | 'delete' | 'add';
}

const Button: FC<IProps> = ({ text, style, variant = 'default', ...props }) => 
        <TouchableOpacity style={[styles.button, styles[variant], style]} {...props}>
            <Text>{text}</Text>
        </TouchableOpacity>

export default Button