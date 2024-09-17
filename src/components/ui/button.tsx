import { motion, MotionProps } from "framer-motion";
import { ButtonHTMLAttributes } from "react";
import { cn } from "../../libs/utils";
import { CoolMode } from "../magicui/cool-mode";

type ButtonComponentProps = MotionProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    children: React.ReactNode;
    className?: string;
  };

const Button = ({ children, className, ...props }: ButtonComponentProps) => {
  return (
    <div className="relative justify-center">
      <CoolMode options={{ size: 15 }}>
        <motion.button className={cn(className)} {...props}>
          {children}
        </motion.button>
      </CoolMode>
    </div>
  );
};

export default Button;
