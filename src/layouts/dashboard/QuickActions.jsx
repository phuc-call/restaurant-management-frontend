import React from "react";
import { Printer, Percent, XCircle, FileBarChart, Lock } from "lucide-react";

const QuickActions = () => (
    <div className="card border-0 shadow-sm rounded-4 mb-4">
        <div className="card-body p-4">
            <h6 className="fw-bold text-muted text-uppercase small mb-3 ls-1">Quick Actions</h6>
            <div className="row g-2">
                <div className="col-6 col-md-4 col-xl-2">
                    <button className="btn btn-outline-primary w-100 border-2 rounded-3 py-2 d-flex flex-column align-items-center gap-1">
                        <Printer size={20}/> <span className="small fw-medium">Print Bill</span>
                    </button>
                </div>
                <div className="col-6 col-md-4 col-xl-2">
                    <button className="btn btn-outline-warning w-100 border-2 rounded-3 py-2 d-flex flex-column align-items-center gap-1">
                        <Percent size={20}/> <span className="small fw-medium">Discount</span>
                    </button>
                </div>
                <div className="col-6 col-md-4 col-xl-2">
                    <button className="btn btn-outline-danger w-100 border-2 rounded-3 py-2 d-flex flex-column align-items-center gap-1">
                        <XCircle size={20}/> <span className="small fw-medium">Void Item</span>
                    </button>
                </div>
                <div className="col-6 col-md-4 col-xl-2">
                    <button className="btn btn-outline-secondary w-100 border-2 rounded-3 py-2 d-flex flex-column align-items-center gap-1">
                        <FileBarChart size={20}/> <span className="small fw-medium">Daily Report</span>
                    </button>
                </div>
                 <div className="col-6 col-md-4 col-xl-2">
                    <button className="btn btn-dark w-100 border-2 rounded-3 py-2 d-flex flex-column align-items-center gap-1">
                        <Lock size={20}/> <span className="small fw-medium">Close Shift</span>
                    </button>
                </div>
            </div>
        </div>
    </div>
)

export default QuickActions;