export default function ActivityFeed() {
  const activities = [
    {
      title: "Sales Invoice Posted",
      time: "2 Minutes Ago",
    },
    {
      title: "Purchase Order Approved",
      time: "10 Minutes Ago",
    },
    {
      title: "Employee Attendance Updated",
      time: "25 Minutes Ago",
    },
    {
      title: "Import Shipment Received",
      time: "1 Hour Ago",
    },
    {
      title: "Inventory Reconciliation Completed",
      time: "2 Hours Ago",
    },
    {
      title: "Monthly ERP Report Generated",
      time: "Today",
    },
  ];

  return (
    <div className="dashboard-card p-6">

      <div className="flex items-center justify-between mb-6">

        <h3 className="text-2xl font-black">
          Activity Timeline
        </h3>

        <span className="text-cyan-400 text-sm">
          Live Updates
        </span>

      </div>

      <div className="space-y-5">

        {activities.map((item, index) => (
          <div
            key={index}
            className="flex gap-4 items-start"
          >

            <div className="flex flex-col items-center">

              <div className="w-3 h-3 rounded-full bg-cyan-400"></div>

              {index !== activities.length - 1 && (
                <div className="w-[2px] h-12 bg-slate-700 mt-2"></div>
              )}

            </div>

            <div className="flex-1 pb-2">

              <h4 className="font-semibold">
                {item.title}
              </h4>

              <p className="text-slate-500 text-sm mt-1">
                {item.time}
              </p>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}
