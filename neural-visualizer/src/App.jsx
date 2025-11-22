import { useEffect } from "react";
import * as d3 from "d3";

export default function App() {
  useEffect(() => {
    const svg = d3.select("#network-svg");

    svg.append("circle")
      .attr("cx", 100)
      .attr("cy", 100)
      .attr("r", 30)
      .attr("fill", "steelblue");
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>Neural Network Visualizer</h1>

      <svg
        id="network-svg"
        width={800}
        height={500}
        style={{ border: "1px solid #ccc", marginTop: 20 }}
      ></svg>
    </div>
  );
}