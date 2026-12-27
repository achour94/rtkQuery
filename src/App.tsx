import { RunsPage } from "./features/runs/RunsPage.tsx";
import { useRunNotifications } from "./services/notifications/use-run-notifications.ts";

function App() {
  useRunNotifications({
    onEvent: (event) => {
      console.info("Run notification received", event);
    },

    onConnected: () => {
      console.info("Notifications channel ready");
    },
  });
  return <RunsPage />;
}

export default App;
