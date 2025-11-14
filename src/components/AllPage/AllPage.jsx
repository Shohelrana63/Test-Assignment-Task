import React from "react";
import "./AllPage.css";
const AllPage = () => {
  return (
    <div className="page-selector-container">
      <div className="page-selector-card">
        <div className="page-item one">
          <div className="page-title">All pages</div>
          <div className="checkbox-box"></div>
        </div>

        <div className="page-item">
          <div className="page-title">Page 1</div>
          <div className="checkbox-box"></div>
        </div>

        <div className="page-item">
          <div className="page-title">Page 2</div>
          <div className="checkbox-box"></div>
        </div>

        <div className="page-item">
          <div className="page-title">Page 3</div>
          <div className="checkbox-box"></div>
        </div>

        <div className="page-item four">
          <div className="page-title">Page 4</div>
          <div className="checkbox-box"></div>
        </div>

        <button className="done-button">Done</button>
      </div>
    </div>
  );
};

export default AllPage;
