import ManagerStatsGrid from "../../layouts/dashboard/ManagerStatsGrid";

const ManagerHome = () => {
  return (
    <>
      <h3 className="fw-bold mb-4">Dashboard Overview</h3>
      <ManagerStatsGrid />
      {/* Chart, recent orders thêm ở đây */}
    </>
  );
};

export default ManagerHome;
