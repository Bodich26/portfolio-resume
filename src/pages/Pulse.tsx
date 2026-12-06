import { myFullProjects } from "../shared";
import { PageWidget } from "../widgets";

export default function Pulse() {
  const { ...pulse } = myFullProjects[4];
  return <PageWidget {...pulse} />;
}
