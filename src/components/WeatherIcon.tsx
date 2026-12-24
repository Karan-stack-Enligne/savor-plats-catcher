import AcUnitIcon from "@mui/icons-material/AcUnit";
import CloudIcon from "@mui/icons-material/Cloud";
import FoggyIcon from "@mui/icons-material/Foggy";
import GrainIcon from "@mui/icons-material/Grain";
import NightsStayIcon from "@mui/icons-material/NightsStay";
import BedtimeIcon from "@mui/icons-material/Bedtime";
import ThunderstormIcon from "@mui/icons-material/Thunderstorm";
import WaterDropIcon from "@mui/icons-material/WaterDrop";
import WbCloudyIcon from "@mui/icons-material/WbCloudy";
import WbSunnyIcon from "@mui/icons-material/WbSunny";
import type { SvgIconProps } from "@mui/material/SvgIcon";

import { describeWeather } from "@/lib/weatherCodes";

interface WeatherIconProps extends SvgIconProps {
  /** WMO weather code from the API. */
  code: number;
  /** Night shows a moon instead of a sun. Defaults to day. */
  isDay?: boolean;
}

/** Picks the MUI icon that matches a weather code. Decorative: the label is shown as text nearby. */
export function WeatherIcon({ code, isDay = true, ...iconProps }: WeatherIconProps) {
  const { kind } = describeWeather(code);
  const props: SvgIconProps = { "aria-hidden": true, ...iconProps };

  switch (kind) {
    case "clear":
      return isDay ? <WbSunnyIcon {...props} /> : <BedtimeIcon {...props} />;
    case "partly-cloudy":
      return isDay ? <WbCloudyIcon {...props} /> : <NightsStayIcon {...props} />;
    case "cloudy":
      return <CloudIcon {...props} />;
    case "fog":
      return <FoggyIcon {...props} />;
    case "drizzle":
      return <GrainIcon {...props} />;
    case "rain":
      return <WaterDropIcon {...props} />;
    case "snow":
      return <AcUnitIcon {...props} />;
    case "storm":
      return <ThunderstormIcon {...props} />;
  }
}
