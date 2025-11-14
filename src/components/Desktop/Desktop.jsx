// CheckboxStack.jsx
import React from "react";
import "./Desktop.css";

const CheckboxStack = () => {
  return (
    <div className="container">
      <div className="checklist">
        <div className="items">
          <div className="checkbox-item unchecked"></div>

          <div className="checkbox-item checked-gra">
            <svg
              className="checkmark checkmark-gra"
              viewBox="0 0 24 24"
              fill="none"
              strokeWidth="3"
            >
              <path
                d="M5 13l4 4L19 7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <div className="checkbox-item checked-gray">
            <svg
              className="checkmark checkmark-gray"
              viewBox="0 0 24 24"
              fill="none"
              strokeWidth="3"
            >
              <path
                d="M5 13l4 4L19 7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <div className="checkbox-item checked-blue">
            <svg
              className="checkmark checkmark-white"
              viewBox="0 0 24 24"
              fill="none"
              strokeWidth="3"
            >
              <path
                d="M5 13l4 4L19 7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div className="checkbox-item checked-blue-dark">
            <svg
              className="checkmark checkmark-white"
              viewBox="0 0 24 24"
              fill="none"
              strokeWidth="3"
            >
              <path
                d="M5 13l4 4L19 7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div className="checkbox-item checked-blue">
            <svg
              className="checkmark checkmark-white"
              viewBox="0 0 24 24"
              fill="none"
              strokeWidth="3"
            >
              <path
                d="M5 13l4 4L19 7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <div className="checkbox-item checked-blue">
            <svg
              className="checkmark checkmark-white"
              viewBox="0 0 24 24"
              fill="none"
              strokeWidth="3"
            >
              <path
                d="M5 13l4 4L19 7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <div className="checkbox-item checked-gra">
            <svg
              className="checkmark checkmark-gra"
              viewBox="0 0 24 24"
              fill="none"
              strokeWidth="3"
            >
              <path
                d="M5 13l4 4L19 7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <div className="checkbox-item unchecked"></div>
        </div>
      </div>
    </div>
  );
};

export default CheckboxStack;
