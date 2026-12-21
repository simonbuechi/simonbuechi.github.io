import SvgIcon, { SvgIconProps } from "@mui/material/SvgIcon";

interface IconProps extends SvgIconProps {
  path: string;
}

function Icon({ path, ...rest }: IconProps) {
  return (
    <SvgIcon {...rest}>
      <path d={path} />
    </SvgIcon>
  );
}

export default Icon;
