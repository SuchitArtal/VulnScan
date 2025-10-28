export function mapSeverity(risk: string): "Critical" | "High" | "Medium" | "Low" {
  const map = {
    High: "Critical",
    Medium: "High",
    Low: "Medium",
    Informational: "Low",
  } as const;
  return (map as any)[risk] ?? "Low";
}