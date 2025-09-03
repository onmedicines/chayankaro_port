import React from "react";
import "./WorkState.css";
const workStats = [
  { title: "Beauty", value: "200+" },
  { title: "Spa", value: "70+" },
  { title: "AC Repairs", value: "220+" },
];

const WorkStats = () => {
  return (
    <div className="work-stats-wrapper">
      <div className="work-stats-container">
        {workStats.map((item, index) => (
          <React.Fragment key={item.title}>
            <div className="work-stats-item">
              <h2 className="work-stats-value">{item.value}</h2>
              <div className="work-stats-title">{item.title}</div>
            </div>
            {index !== workStats.length - 1 && (
              <div className="work-stats-divider" />
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default WorkStats;
