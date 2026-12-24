import WifiOffIcon from "@mui/icons-material/WifiOff";
import Alert from "@mui/material/Alert";
import Collapse from "@mui/material/Collapse";

import { useOnlineStatus } from "@/hooks/useOnlineStatus";

/** Slides in above the header (so it stays visible while scrolling) when there is no connection. */
export function OfflineBanner() {
  const isOnline = useOnlineStatus();

  return (
    <Collapse in={!isOnline} unmountOnExit>
      <Alert
        severity="warning"
        variant="filled"
        icon={<WifiOffIcon />}
        sx={{
          borderRadius: 0,
          justifyContent: "center",
          py: 0.25,
        }}
      >
        You're offline. Forecasts can't be updated until you reconnect.
      </Alert>
    </Collapse>
  );
}
