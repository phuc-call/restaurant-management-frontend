import React from "react";
import { Card } from "react-bootstrap";

const PageWrapper = ({
  icon: Icon,
  title,
  subtitle,
  headerActions,
  toolbar,
  children,
  footer,
}) => {
  return (
    <div className="page-wrapper">
      {/* HEADER */}
      <div className="page-header mb-4">
        <div className="d-flex justify-content-between align-items-start">
          <div>
            <div className="d-flex align-items-center gap-2 mb-1">
              {Icon && <Icon size={22} className="text-primary" />}
              <h4 className="fw-bold text-dark mb-0">{title}</h4>
            </div>
            {subtitle && (
              <span className="text-muted small">{subtitle}</span>
            )}
          </div>
          {headerActions && (
            <div className="page-header-actions">{headerActions}</div>
          )}
        </div>
      </div>

      {/* CARD */}
      <Card className="page-card border-0 shadow-sm rounded-4 overflow-hidden">
        {toolbar && (
          <Card.Header className="page-toolbar bg-white border-bottom">
            {toolbar}
          </Card.Header>
        )}

        {/* CONTENT */}
        <div className="page-content">
          {children}
        </div>

        {footer && (
          <Card.Footer className="page-footer bg-white border-top">
            {footer}
          </Card.Footer>
        )}
      </Card>

      <style jsx>{`
        .page-wrapper {
          padding: 2rem;
          background-color: #f8f9fa;
          min-height: 100vh; /* FULL HEIGHT */
        }

        .page-header {
          margin-bottom: 2rem;
        }

        .page-card {
          background: white;
          border-radius: 1rem;
          min-height: calc(100vh - 140px); /* CARD CAO LÊN */
          display: flex;
          flex-direction: column;
        }

        .page-toolbar {
          padding: 1.75rem 2rem;
          background: white;
          border-bottom: 1px solid #e9ecef;
        }

        

        .page-footer {
          padding: 1.5rem 2rem;
          background: white;
          border-top: 1px solid #e9ecef;
        }

        @media (max-width: 768px) {
          .page-wrapper {
            padding: 1rem;
          }

          .page-content {
            padding: 1.25rem;
            min-height: 400px;
          }

          .page-toolbar,
          .page-footer {
            padding: 1rem 1.25rem;
          }
        }
      `}</style>
    </div>
  );
};

export default PageWrapper;
