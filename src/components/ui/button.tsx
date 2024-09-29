import { motion, MotionProps } from "framer-motion";
import { ButtonHTMLAttributes, memo } from "react";
import { cn } from "../../libs/utils";
import { CoolMode } from "../magicui/cool-mode";

type ButtonComponentProps = MotionProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    children: React.ReactNode;
    className?: string;
  };

const Button = ({ children, className, ...props }: ButtonComponentProps) => {
  return (
    <div className="relative justify-center select-none">
      <CoolMode options={{ size: 15 }}>
        <motion.button
          className={cn("text-secondary",className)}
          {...props}
          
          whileHover={{
            scale: 1.1,
            transitionBehavior: "ease-out",
            filter: "brightness(0.9)",
          }}
          whileTap={{ scale: 0.9, transitionBehavior: "ease-out" }}
        >
          {children}
        </motion.button>
      </CoolMode>
    </div>
  );
};

export default memo(Button);
