import { Avatar, Indicator, NavLink } from "@mantine/core";
import { IconAnchor, IconAsset, IconBell, IconSettings } from "@tabler/icons-react";
import NavLinks from "./NavLinks";

// Header.tsx
const Header = () => {
  return (
    <div className="w-full bg-mineshaft-900 h-20 text-white flex px-6 justify-between items-center">

      <div className="flex gap-1 items-center text-bright-sun-400">
        <IconAnchor className="h-10 w-10 stroke-1.5" />
        <div className="text-3xl font-semibold">Job-Now</div>
      </div>

      {NavLinks()}

      <div className="flex gap-3 items-center">
        <div className="flex items-center gap-2">
          <div>Manish Baghel</div>
          <Avatar src="avatar.png" alt="it's me" />
        </div>
        <div className="bg-mineshaft-900 p-1.5 rounded-full">
          <IconSettings stroke={1.5} />
        </div>
        <div className="bg-mineshaft-900 p-1.5 rounded-full" >
          <Indicator color="brightSun" offset={6} size={8} processing>
            <IconBell stroke={1.5} />
          </Indicator>
        </div>

      </div>

    </div>
  );
}

export default Header 