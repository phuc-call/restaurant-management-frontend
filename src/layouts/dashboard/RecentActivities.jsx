import React from "react";

const RecentActivities = () => (
  <div className="card shadow-sm border-0 mt-4">
    <div className="card-body">
      <h5 className="fw-bold">Recent Activities</h5>

      <ul className="list-group list-group-flush mt-3">
        <li className="list-group-item">
          <strong>New order #1234</strong> from John S. – $150
          <span className="text-muted"> (2 mins ago)</span>
        </li>

        <li className="list-group-item">
          User <strong>Sarah K</strong> signed up
          <span className="text-muted"> (1 hour ago)</span>
        </li>

        <li className="list-group-item">
          Report <strong>Q3 Performance</strong> generated
          <span className="text-muted"> (3 hours ago)</span>
        </li>

        <li className="list-group-item">
          System update completed
          <span className="text-muted"> (Yesterday)</span>
        </li>
      </ul>
    </div>
  </div>
);

export default RecentActivities;
